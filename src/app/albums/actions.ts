'use server';

import { insertPickerSession } from '@/data-access/picker-session';
import * as API from '@/lib/photos/sessions';
import { MediaFile, PickedMediaItem } from '@/types';
import { getSession } from '@/use-cases';
import { getAccessTokenUseCase } from '@/use-cases/authentication';
import { getImageUseCase, getPickedMediaUseCase } from '@/use-cases/media';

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
    pollInterval: durationToMillis(pollingConfig.pollInterval),
    timeoutIn: durationToMillis(pollingConfig.timeoutIn),
    expireTime: new Date(expireTime),
    maxItemCount: parseInt(pickingConfig.maxItemCount),
  });

  return { id, uri };
};

export const getPickerSessionAction = async (sessionId: string) => {
  const user = await getSession();

  return await getPickedMediaUseCase(user.sub, sessionId);
};

export const removePickerSessionAction = async () => {};

export const getImageAction = async (
  userId: string,
  properties: { baseUrl: string; width: number; height: number }
) => {
  const { baseUrl, width, height } = properties;

  const accessToken = await getAccessTokenUseCase(userId);

  return await getImageUseCase(accessToken, baseUrl, width, height);
};
