'use server';

import { env } from '@/env';
import { Session } from '@/types';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';

export async function getSession() {
  const cookieStore: any = await cookies();
  const session = await getIronSession<Session>(cookieStore, {
    password: env.SECRET,
    cookieName: env.COOKIE_NAME,
  });

  return session;
}

export async function updateSessionValue(name: keyof Session, value: any) {
  const session = await getSession();

  session[name] = value;
  await session.save();
}

export async function getSessionValue(name: keyof Session) {
  const session = await getSession();

  return session[name];
}
