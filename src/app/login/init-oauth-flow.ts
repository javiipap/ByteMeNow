'use server';

import { generateAuthUrl } from '@/lib/auth';
import { updateSessionValue } from '@/lib/session';

export async function initiOAuthFlow() {
  const [redirectURI, state] = generateAuthUrl();

  await updateSessionValue('state', state);

  return redirectURI;
}
