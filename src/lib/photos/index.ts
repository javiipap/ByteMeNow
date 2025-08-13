import { ListResponse, PickedMediaItem } from '@/types';

const PHOTOS_ENDPOINT = 'https://photospicker.googleapis.com/v1/mediaItems';

export const listMediaItems = async (
  accessToken: string,
  sessionId: string,
  nextPageToken: string | null = null,
  pageSize: number = 50
) => {
  const params = new URLSearchParams();
  params.append('pageSize', pageSize.toString());
  params.append('sessionId', sessionId);

  if (nextPageToken) {
    params.append('pageToken', nextPageToken);
  }

  const res = await fetch(`${PHOTOS_ENDPOINT}?${params}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(
      `Failed to list elements (${nextPageToken}): ${res.status} ${errorText}`
    );
  }

  const data = await res.json();

  console.log(data, accessToken);
  return data as ListResponse<PickedMediaItem>;
};
