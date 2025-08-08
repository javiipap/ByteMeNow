import { env } from '@/env';
import * as jose from 'jose';

export const createToken = async (claims: jose.JWTPayload) => {
  const secret = Buffer.from(env.SECRET, 'hex');

  return await new jose.SignJWT(claims)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setAudience(env.APP_NAME)
    .sign(secret);
};

export const validateToken = async <T>(token: string) => {
  const secret = Buffer.from(env.SECRET, 'hex');

  const decoded = await jose.jwtVerify<T>(token, secret, {
    audience: env.APP_NAME,
  });

  return decoded.payload;
};

export const createEncryptedToken = async (claims: jose.JWTPayload) => {
  const secret = Buffer.from(env.SECRET, 'hex');

  return await new jose.EncryptJWT(claims)
    .setProtectedHeader({ alg: 'dir', enc: 'A128CBC-HS256' })
    .setIssuedAt()
    .setAudience(env.APP_NAME)
    .encrypt(secret);
};

export const decryptToken = async <T>(token: string) => {
  const secret = Buffer.from(env.SECRET, 'hex');

  const decoded = await jose.jwtDecrypt<T>(token, secret, {
    audience: env.APP_NAME,
  });

  return decoded.payload;
};
