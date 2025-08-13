import { RawPickerSession } from '@/types';

const SESSIONS_ENDPOINT = 'https://photospicker.googleapis.com/v1/sessions';

export const createPickerSession = async (
  accessToken: string,
  requestId?: string
) => {
  const params = new URLSearchParams();
  if (requestId) {
    params.append('requestId', requestId);
  }

  const pickingConfig: Pick<RawPickerSession, 'pickingConfig'> = {
    pickingConfig: {
      maxItemCount: '2000',
    },
  };

  const res = await fetch(`${SESSIONS_ENDPOINT}?${params}`, {
    method: 'POST',
    body: JSON.stringify(pickingConfig),
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-type': 'application/json',
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(
      `Failed to create session${requestId ? ` (${requestId})` : ''}: ${
        res.status
      } ${errorText}`
    );
  }

  const data: RawPickerSession = await res.json();

  return data;
};

export const getPickerSession = async (
  accessToken: string,
  pickerSessionId: string
) => {
  const res = await fetch(`${SESSIONS_ENDPOINT}/${pickerSessionId}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(
      `Failed to retrieve session ${pickerSessionId}: ${res.status} ${errorText}`
    );
  }

  const data: RawPickerSession = await res.json();

  return data;
};

export const deletePickerSession = async (
  accessToken: string,
  pickerSessionId: string
) => {
  const res = await fetch(`${SESSIONS_ENDPOINT}/${pickerSessionId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(
      `Failed to retrieve session ${pickerSessionId}: ${res.status} ${errorText}`
    );
  }
};
