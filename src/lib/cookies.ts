import { CookieName } from '@/types';
import { ResponseCookie } from 'next/dist/compiled/@edge-runtime/cookies';
import { cookies } from 'next/headers';

export const setCookie = async (
  name: CookieName,
  value: string,
  options?: Partial<ResponseCookie>
) => {
  const cookieStore = await cookies();

  cookieStore.set(name, value, options);
};

export const getCookie = async (name: CookieName, remove: boolean = false) => {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(name);

  if (!cookie) {
    return undefined;
  }

  if (remove) {
    cookieStore.delete(name);
  }

  return cookie.value;
};
