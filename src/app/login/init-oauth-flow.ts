'use server';

import { generateAuthUrl } from '@/lib/auth/oauth';
import { setCookie } from '@/lib/cookies';

export async function initiOAuthFlow() {
  const [redirectURI, state] = generateAuthUrl();

  await setCookie('state', state);

  return redirectURI;
}
