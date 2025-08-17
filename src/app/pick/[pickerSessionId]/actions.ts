'use server';

import { getSession } from '@/use-cases';
import { getAccessTokenUseCase } from '@/use-cases/authentication';
import {
  getImageUseCase,
  getPickedMediaUseCase,
  storePickedMediaItemsUseCase,
} from '@/use-cases/media';

export const getPickedMediaItemsAction = async (sessionId: string) => {
  const user = await getSession();

  return await getPickedMediaUseCase(user.sub, sessionId);
};

export const removePickerSessionAction = async () => {};

export const getImageAction = async (properties: {
  baseUrl: string;
  width: number;
  height: number;
}) => {
  const { sub } = await getSession();
  const { baseUrl, width, height } = properties;

  const accessToken = await getAccessTokenUseCase(sub);

  return await getImageUseCase(accessToken, baseUrl, width, height);
};

export const storePickedMediaItemsAction = async (pickerSessionId: string) => {
  const { sub } = await getSession();

  await storePickedMediaItemsUseCase(sub, pickerSessionId);
};
