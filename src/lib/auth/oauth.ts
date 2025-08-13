import { env } from '@/env';
import { IdToken } from '@/types';
import crypto from 'crypto';
import { createRemoteJWKSet, jwtVerify } from 'jose';

const SCOPES = [
  'https://www.googleapis.com/auth/photospicker.mediaitems.readonly',
  'openid',
  'email',
  'profile',
];

const GOOGLE_AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth';
const JWKS_URI = 'https://www.googleapis.com/oauth2/v3/certs';
const ISSUER = 'https://accounts.google.com';
export const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';

export const getRedirectURI = () => {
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

export async function validateToken(token: string) {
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
