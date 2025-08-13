import {
  createUser,
  getTokens,
  getUser,
  updateTokens,
} from '@/data-access/user';
import { env } from '@/env';
import {
  getRedirectURI,
  GOOGLE_TOKEN_ENDPOINT,
  validateToken,
} from '@/lib/auth/oauth';
import { GoogleTokenResponse } from '@/types';

export const getAccessTokenUseCase = async (userId: string) => {
  const tokens = await getTokens(userId);

  // 5 segundos de margen
  if ((tokens.expiresIn + 5) * 1000 >= Date.now()) {
    return tokens.accessToken;
  }

  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_SECRET,
    refresh_token: tokens.refreshToken,
    grant_type: 'refresh_token',
  });

  const res = await fetch(`${GOOGLE_TOKEN_ENDPOINT}?${params}`, {
    method: 'POST',
    body: params,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  const response: GoogleTokenResponse = await res.json();

  await updateTokens(userId, {
    accessToken: response.access_token,
    refreshToken: response.refresh_token,
    expiresIn: response.expires_in,
  });

  return response.access_token;
};

export const saveAccessTokensUseCase = async (
  queryParams: Record<string, string>,
  expectedState?: string
) => {
  const { code, error, state } = queryParams;

  if (error) {
    throw new Error(error);
  }

  if (!code) {
    throw new Error('Missing auth code');
  }

  if (state !== expectedState) {
    throw new Error('Invalid server state');
  }

  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_SECRET,
    code,
    grant_type: 'authorization_code',
    redirect_uri: getRedirectURI(),
  });

  const res = await fetch(`${GOOGLE_TOKEN_ENDPOINT}?${params}`, {
    method: 'POST',
    body: params,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });

  const response: GoogleTokenResponse = await res.json();

  const { email, sub, ...decodedToken } = await validateToken(
    response.id_token
  );

  try {
    const { name, id } = await getUser({ email });

    await updateTokens(id, {
      accessToken: response.access_token,
      refreshToken: response.refresh_token,
      expiresIn: response.expires_in,
    });

    return { sub: id.toString(), email, name };
  } catch {} // User doesen't exist

  const fullName = `${decodedToken.given_name} ${decodedToken.family_name}`;

  const userId = await createUser({
    email,
    googleId: sub,
    name: fullName,
    accessToken: response.access_token,
    expiresIn: response.expires_in,
    refreshToken: response.refresh_token,
  });

  return { sub: userId.toString(), email, name: fullName };
};
