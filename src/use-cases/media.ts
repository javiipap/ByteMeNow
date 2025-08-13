import { insertMediaItems } from '@/data-access/media-item';
import { endPickerSession } from '@/data-access/picker-session';
import { listMediaItems } from '@/lib/photos';
import * as API from '@/lib/photos/sessions';
import { getAccessTokenUseCase } from '@/use-cases/authentication';

export const getPickedMediaUseCase = async (
  userId: string,
  sessionId: string
) => {
  const accessToken = await getAccessTokenUseCase(userId);
  const rawPickerSession = await API.getPickerSession(accessToken, sessionId);

  if (rawPickerSession.mediaItemsSet) {
    await endPickerSession(sessionId);

    const { mediaItems: rawMediaItems } = await listMediaItems(
      accessToken,
      sessionId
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
      };

      return mediaItem;
    });

    await insertMediaItems(mediaItems);

    return mediaItems;
  }

  return null;
};

export const getImageUseCase = async (
  accessToken: string,
  baseUrl: string,
  width: number,
  height: number
) => {
  const response = await fetch(baseUrl + `=w${width}-h${height}-d`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Couldn\'t fetch image ${baseUrl}`);
  }

  return await response.blob();
};
