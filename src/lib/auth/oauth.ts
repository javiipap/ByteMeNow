import {
  createUser,
  getTokens,
  getUser,
  updateTokens,
} from '@/data-access/user';
import { env } from '@/env';
import { GoogleTokenResponse, IdToken } from '@/types';
import crypto from 'crypto';
import { createRemoteJWKSet, jwtVerify } from 'jose';

const SCOPES = [
  'https://www.googleapis.com/auth/photoslibrary.readonly.appcreateddata',
  'https://www.googleapis.com/auth/photoslibrary.appendonly',
  'openid',
  'email',
  'profile',
];

const GOOGLE_AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth';
const JWKS_URI = 'https://www.googleapis.com/oauth2/v3/certs';
const ISSUER = 'https://accounts.google.com';
const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';

const getRedirectURI = () => {
  const redirectUriBase =
    env.NODE_ENV === 'production'
      ? `https://${env.DOMAIN}`
      : 'http://localhost:3000';

  return `${redirectUriBase}/api/auth/redirect`;
};

export const generateAuthUrl = () => {
  const state = crypto.randomBytes(32).toString('hex');

  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: getRedirectURI(),
    response_type: 'code',
    scope: SCOPES.join(' '),
    access_type: 'offline',
    prompt: 'consent',
    state,
  });

  return [`${GOOGLE_AUTH_ENDPOINT}?${params}`, state];
};

export const callback = async (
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
    const { name, id } = await getUser(email);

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

export const getAccessToken = async (userId: number) => {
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

async function validateToken(token: string) {
  const JWKS = createRemoteJWKSet(new URL(JWKS_URI));

  try {
    const payload = await jwtVerify(token, JWKS, {
      issuer: ISSUER,
      audience: env.GOOGLE_CLIENT_ID,
      algorithms: ['RS256'],
    });

    return payload.payload as IdToken;
  } catch (error) {
    console.error(error);
    throw new Error('Invalid token signature');
  }
}
