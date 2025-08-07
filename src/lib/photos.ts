import { Album, ListResponse, MediaItem } from '@/types';

const GOOGLE_PHOTOS_ENDPOINT_BASE = 'https://photoslibrary.googleapis.com/v1/';

const PHOTOS_ENDPOINT = GOOGLE_PHOTOS_ENDPOINT_BASE + 'mediaItems';
const ALBUMS_ENDPOINT = GOOGLE_PHOTOS_ENDPOINT_BASE + 'albums';

const listRequest =
  <T>(endpoint: string) =>
  async (
    accessToken: string,
    nextPageToken: string | null = null,
    pageSize: number = 100
  ) => {
    const params = new URLSearchParams();
    params.append('pageSize', pageSize.toString());

    if (nextPageToken) {
      params.append('nextPageToken', nextPageToken);
    }

    try {
      const res = await fetch(`${endpoint}?${params}`, {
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
      return data as ListResponse<T>;
    } catch (error) {
      console.error('Error in list request:', error);

      throw error;
    }
  };

const getRequest =
  <T>(endpoint: string) =>
  async (accessToken: string, id: string) => {
    try {
      const res = await fetch(`${endpoint}/${id}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to get ${id}: ${res.status} ${errorText}`);
      }

      const data = await res.json();
      return data as T;
    } catch (error) {
      console.error('Error in get request:', error);

      throw error;
    }
  };

export const listPhotos = listRequest<MediaItem>(PHOTOS_ENDPOINT);
export const listAlbums = listRequest<Album>(ALBUMS_ENDPOINT);
export const getPhoto = getRequest<MediaItem>(PHOTOS_ENDPOINT);
export const getAlbum = getRequest<Album>(ALBUMS_ENDPOINT);
