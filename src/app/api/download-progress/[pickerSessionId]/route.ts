import {
  getDownloadTask,
  registerDownloadTaskListener,
} from '@/data-access/download-progress';
import { NextRequest } from 'next/server';

// export const runtime = 'node';
// export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ pickerSessionId: string }> }
) {
  const { pickerSessionId } = await params;

  const downloadTask = await getDownloadTask(pickerSessionId);

  const responseStream = new TransformStream();
  const writer = responseStream.writable.getWriter();
  const encoder = new TextEncoder();

  writer.write(
    encoder.encode(`data: ${JSON.stringify({ ...downloadTask })}\n\n`)
  );

  registerDownloadTaskListener(pickerSessionId, async (message) => {
    console.log('Recieved new event');
    const { filename } = JSON.parse(message);

    const downloadTask = await getDownloadTask(pickerSessionId);

    writer.write(
      encoder.encode(
        `data: ${JSON.stringify({ filename, ...downloadTask })}\n\n`
      )
    );
  });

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
