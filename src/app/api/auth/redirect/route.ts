import type { NextRequest } from 'next/server';
import { callback } from '@/lib/auth';
import { getSessionValue, updateSessionValue } from '@/lib/session';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const state = await getSessionValue('state');

  try {
    await callback(Object.fromEntries(searchParams), state);
  } catch (error) {
    return Response.json({ status: 500, reason: (error as Error).message });
  }

  // TODO: Hacer un jwt con el email del usuario??

  return Response.json({ status: 200 });
}
