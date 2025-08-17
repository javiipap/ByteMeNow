import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(req: NextRequest, res: NextResponse) {
  const { searchParams } = new URL(req.url as string);
  const type = searchParams.get('type') || null;

  if (!type || amount < 0) {
    return new Response(JSON.stringify({ error: 'invalid transaction' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  const responseStream = new TransformStream();
  const writer = responseStream.writable.getWriter();
  const encoder = new TextEncoder();
  let closed = false;

  function sendStatus(status: string) {
    writer.write(
      encoder.encode(`data: ${JSON.stringify({ status, type, amount })}\n\n`)
    );
  }

  // Return the SSE response
  return new Response(responseStream.readable, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Content-Encoding': 'none',
    },
  });
}
