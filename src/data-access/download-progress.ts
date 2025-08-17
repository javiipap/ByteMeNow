import { redisClient } from '@/db/key-store';
import { env } from '@/env';
import { DownloadTask, ProgressStatus } from '@/types/redis';
import { createClient } from 'redis';

export const createDownloadTask = async ({
  pickerSessionId,
  userId,
  ...rest
}: DownloadTask) => {
  await redisClient.hSet(`picker_session:${pickerSessionId}`, {
    ...rest,
    picker_session_id: pickerSessionId,
    user_id: userId,
  });
};

export const publishDownloadUpdate = async (
  pickerSessionId: string,
  filename: string
) => {
  await redisClient.hIncrBy(
    `picker_session:${pickerSessionId}`,
    'downloaded',
    1
  );

  await redisClient.publish(
    `progress:${pickerSessionId}`,
    JSON.stringify({ filename })
  );
};

export const updateDownloadTaskStatus = async (
  pickerSessionId: string,
  status: ProgressStatus
) => {
  await redisClient.hSet(`picker_session:${pickerSessionId}`, 'status', status);
};

export const getDownloadTask = async (pickerSessionId: string) => {
  const { user_id, status, downloaded, total } = await redisClient.hGetAll(
    `picker_session:${pickerSessionId}`
  );

  return {
    pickerSessionId,
    userId: user_id,
    status,
    downloaded: parseInt(downloaded),
    total: parseInt(total),
  } as DownloadTask;
};

export const registerDownloadTaskListener = async (
  pickerSessionId: string,
  listener: (message: string) => void
) => {
  const subscribeClient = createClient({ url: env.REDIS_URL });

  subscribeClient.on('error', (err) => console.log('Redis Client Error', err));

  subscribeClient.connect();
  console.log('subscribing listener');

  try {
    await subscribeClient.subscribe(`progress:${pickerSessionId}`, listener);
  } finally {
    subscribeClient.destroy();
  }
};
