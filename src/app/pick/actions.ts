'use server';

import { insertPickerSession } from '@/data-access/picker-session';
import * as API from '@/lib/photos/sessions';
import { getSession } from '@/use-cases';
import { getAccessTokenUseCase } from '@/use-cases/authentication';
import { retrievePickedMediaItemsAction } from '@/use-cases/media';

const durationToMillis = (duration: string) =>
  parseInt(duration.replace('s', '')) * 1000;

export const createPickerSessionAction = async () => {
  const { sub } = await getSession();
  const accessToken = await getAccessTokenUseCase(sub);
  const {
    id,
    pickerUri: uri,
    pickingConfig,
    pollingConfig,
    expireTime,
  } = await API.createPickerSession(accessToken);

  await insertPickerSession({
    id,
    uri,
    userId: sub,
    pollInterval: durationToMillis(pollingConfig.pollInterval),
    timeoutIn: durationToMillis(pollingConfig.timeoutIn),
    expireTime: new Date(expireTime),
    maxItemCount: parseInt(pickingConfig.maxItemCount),
  });

  retrievePickedMediaItemsAction(sub, id)
    .then((items) => {
      console.log(
        `Donwloaded all images (${items.length}) metadata in session ${id}`
      );
    })
    .catch(console.error);

  return { id, uri };
};
