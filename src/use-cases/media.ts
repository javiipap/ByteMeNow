import {
  createDownloadTask,
  publishDownloadUpdate,
  updateDownloadTaskStatus,
} from '@/data-access/download-progress';
import { insertMediaItems } from '@/data-access/media-item';
import {
  endPickerSession,
  getPickerSession,
} from '@/data-access/picker-session';
import { MediaItem } from '@/db/schema';
import { env } from '@/env';
import { listMediaItems } from '@/lib/photos';
import * as API from '@/lib/photos/sessions';
import { getAccessTokenUseCase } from '@/use-cases/authentication';
import { sleep } from '@/utils';
import fs from 'fs';

export const getPickedMediaUseCase = async (
  userId: string,
  pickerSessionId: string
) => {
  const pickerSession = await getPickerSession(pickerSessionId, true);

  if (pickerSession.status === 'OPEN') return null;

  if (userId !== pickerSession.userId) {
    throw new Error("This pickerSession doesn't belong to the user");
  }

  return pickerSession;
};

export const getImageUseCase = async (
  accessToken: string,
  baseUrl: string,
  width: number,
  height: number
) => {
  const response = await fetch(baseUrl + `=w${width}-h${height}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Couldn't fetch image ${baseUrl}`);
  }

  return await response.blob();
};

export const retrievePickedMediaItemsAction = async (
  userId: string,
  pickerSessionId: string
) => {
  const accessToken = await getAccessTokenUseCase(userId);

  while (true) {
    const rawPickerSession = await API.getPickerSession(
      accessToken,
      pickerSessionId
    );

    if (!rawPickerSession.mediaItemsSet) {
      await sleep(3000);
      continue;
    }

    await endPickerSession(pickerSessionId);

    const { mediaItems: rawMediaItems } = await listMediaItems(
      accessToken,
      pickerSessionId
    );

    const mediaItems = rawMediaItems.map((item) => {
      const { id, mediaFile, type, createTime } = item;

      const { baseUrl, mimeType, filename } = mediaFile;

      const mediaItem = {
        mediaItemId: id,
        type,
        createTime: new Date(createTime),
        userId,
        baseUrl,
        mimeType,
        filename,
        metadata: mediaFile.mediaFileMetadata,
        pickerSessionId,
      };

      return mediaItem;
    });

    await insertMediaItems(mediaItems);

    return mediaItems;
  }
};

const storePickedMediaItem =
  (userId: string, pickerSessionId: string) => async (mediaItem: MediaItem) => {
    const accessToken = await getAccessTokenUseCase(userId);

    await sleep(3000); // TODO: Remove

    const { baseUrl, filename, metadata, type, mimeType } = mediaItem;

    const url =
      `${baseUrl}=d` +
      (type === 'PHOTO' ? `-w${metadata.width}-h${metadata.height}` : 'v');

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) {
      console.error(await response.json());
      throw new Error(`Error al descargar la imagen: ${response.statusText}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(env.BASE_DIR + filename, buffer);

    await publishDownloadUpdate(pickerSessionId, mediaItem.filename);

    console.log('Imagen descargada y guardada con éxito.');
  };

export const runBackgroundDownload = async (
  userId: string,
  pickerSessionId: string,
  media: any
) => {
  try {
    const result = await Promise.allSettled(
      media.map(storePickedMediaItem(userId, pickerSessionId))
    );

    await updateDownloadTaskStatus(pickerSessionId, 'completed');

    for (const res of result) {
      if (res.status === 'rejected') {
        // Reintentar...
        console.error(res.reason);
      }
    }
  } catch (error) {
    console.error(error);

    await updateDownloadTaskStatus(pickerSessionId, 'failed');
  }
};

export const storePickedMediaItemsUseCase = async (
  userId: string,
  pickerSessionId: string
) => {
  const pickerSession = await getPickerSession(pickerSessionId, true);

  if (pickerSession.userId !== userId) {
    throw new Error("This pickerSession doesn't belong to the user");
  }

  await createDownloadTask({
    pickerSessionId,
    userId,
    total: pickerSession.media.length,
    downloaded: 0,
    status: 'in_progress',
  });

  runBackgroundDownload(userId, pickerSessionId, pickerSession.media);
};
