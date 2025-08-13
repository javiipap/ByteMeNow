import { refreshAccessToken, validateSessionToken } from '@/lib/auth/sessions';
import { getCookie, setCookie } from '@/lib/cookies';

export const getSession = async () => {
  const sessionToken = await getCookie('session_token');

  if (!sessionToken) {
    throw new Error('No session token');
  }

  try {
    const session = await validateSessionToken(sessionToken);

    return session;
  } catch (error) {
    const refreshToken = await getCookie('refresh_token');
    const { sessionToken, refreshToken: nextRefreshToken } =
      await refreshAccessToken(refreshToken!);

    await setCookie('session_token', sessionToken.jwt);
    await setCookie('refresh_token', nextRefreshToken.jwt);

    return sessionToken.content;
  }
};
