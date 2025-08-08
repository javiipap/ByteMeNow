import type { NextRequest } from 'next/server';
import { callback } from '@/lib/auth/oauth';
import { createSession } from '@/lib/auth/sessions';
import { getCookie, setCookie } from '@/lib/cookies';
import { env } from '@/env';
import { redirect } from 'next/navigation';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const state = await getCookie('state', true);

  if (!state) {
    return Response.json({
      status: 400,
      reason: 'Conflict with server internal state',
    });
  }

  let user;

  try {
    user = await callback(Object.fromEntries(searchParams), state);
  } catch (error) {
    console.error(error);
    return Response.json({ status: 500, reason: (error as Error).message });
  }

  // create session
  const { token, refreshToken } = await createSession(user);

  await setCookie('session_token', token, {
    // httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
  });

  await setCookie('refresh_token', refreshToken, {
    // httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
  });

  redirect('/');
}
