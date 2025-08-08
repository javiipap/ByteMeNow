import {
  getSessionWithUserInfo,
  incrementSessionVersion,
  insertSession,
  removeSession,
  updateSession,
} from '@/data-access/session';
import { Session, User } from '@/db/schema';
import {
  createEncryptedToken,
  createToken,
  decryptToken,
  validateToken,
} from '@/lib/auth/jwt';
import {
  RefreshJWT,
  RefreshPayload,
  SessionJWT,
  SessionPayload,
} from '@/types';
import { randomUUID } from 'crypto';

const TOKEN_EXP = 15 * 60 * 1000;
const REFRESH_TOKEN_EXP = 5 * 24 * 60 * 60 * 1000;
const RENEWAL_THRESHOLD = 12 * 60 * 60 * 1000;

async function generateAccessToken(payload: SessionPayload) {
  const content = {
    exp: new Date(Date.now() + TOKEN_EXP).getTime(),
    ...payload,
  };

  const jwt = await createToken(content);

  return { content, jwt };
}

async function generateRefreshToken(payload: RefreshPayload) {
  const content = {
    exp: new Date(Date.now() + REFRESH_TOKEN_EXP).getTime(),
    ...payload,
  };

  const jwt = await createEncryptedToken(content);

  return { content, jwt };
}

export const createSession = async (user: SessionPayload) => {
  const { jwt: token } = await generateAccessToken(user);
  const refreshToken = await generateRefreshToken({
    jti: randomUUID(),
    version: 1,
  });

  const session: Session = {
    id: refreshToken.content.jti,
    userId: parseInt(user.sub),
    refreshToken: refreshToken.jwt,
    refreshTokenExpiresAt: new Date(refreshToken.content.exp),
    version: 1,
  };

  await insertSession(session);

  return { token, refreshToken: refreshToken.jwt };
};

export const validateSessionToken = async (token: string) => {
  const decodedToken = await validateToken<SessionJWT>(token);

  return decodedToken;
};

export const refreshAccessToken = async (refreshToken: string) => {
  const decryptedToken = await decryptToken<RefreshJWT>(refreshToken);

  const result = await getSessionWithUserInfo(decryptedToken.jti);

  if (!result) {
    throw new Error('Session not found');
  }

  const { user, session } = result;

  if (session.version > decryptedToken.version) {
    throw new Error('This refresh token has been invalidated');
  }

  const accessToken = await generateAccessToken({
    sub: user.id.toString(),
    email: user.email,
    name: user.name,
  });

  const nextRefreshToken = await generateRefreshToken({
    jti: randomUUID(),
    version: 1,
  });

  await updateSession(session.id, {
    id: nextRefreshToken.content.jti,
    userId: user.id,
    refreshToken: nextRefreshToken.jwt,
    refreshTokenExpiresAt: new Date(nextRefreshToken.content.exp),
    version: session.version,
  });

  return { accessToken, refreshToken: nextRefreshToken };
};

export const invalidateSession = async (sessionId: string) => {
  await removeSession(sessionId);
};

export const invalidateRefreshToken = async (sessionId: string) => {
  await incrementSessionVersion(sessionId);
};

export type SessionValidationResult =
  | { session: Session; user: User }
  | { session: null; user: null };
