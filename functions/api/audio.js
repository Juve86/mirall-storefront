export async function onRequest(context) {
  const url = new URL(context.request.url);

  try {
    const assetUrl = new URL('/MMW-2.mp3', url.origin).toString();
    const assetRequest = new Request(assetUrl, { method: 'GET' });
    const assetResponse = context.env?.ASSETS
      ? await context.env.ASSETS.fetch(assetRequest)
      : await fetch(assetRequest);

    if (!assetResponse || !assetResponse.ok) {
      return new Response('Audio asset not found', { status: 404 });
    }

    const arrayBuffer = await assetResponse.arrayBuffer();
    const total = arrayBuffer.byteLength;
    const isHead = context.request.method === 'HEAD';
    const rangeHeader =
      context.request.headers.get('Range') || context.request.headers.get('range');

    const baseHeaders = {
      'Content-Type': 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Access-Control-Allow-Origin': '*',
    };

    if (rangeHeader) {
      const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
      if (match) {
        let start = match[1] ? parseInt(match[1], 10) : 0;
        let end = match[2] ? parseInt(match[2], 10) : total - 1;

        if (!match[1] && match[2]) {
          const suffixLength = parseInt(match[2], 10);
          start = Math.max(0, total - suffixLength);
          end = total - 1;
        }

        if (end >= total) {
          end = total - 1;
        }

        if (isNaN(start) || isNaN(end) || start > end || start < 0 || start >= total) {
          return new Response(null, {
            status: 416,
            headers: {
              ...baseHeaders,
              'Content-Range': `bytes */${total}`,
            },
          });
        }

        const chunkLength = end - start + 1;
        const body = isHead ? null : arrayBuffer.slice(start, end + 1);

        return new Response(body, {
          status: 206,
          headers: {
            ...baseHeaders,
            'Content-Range': `bytes ${start}-${end}/${total}`,
            'Content-Length': String(chunkLength),
          },
        });
      }
    }

    return new Response(isHead ? null : arrayBuffer, {
      status: 200,
      headers: {
        ...baseHeaders,
        'Content-Length': String(total),
      },
    });
  } catch (err) {
    return Response.redirect(new URL('/MMW-2.mp3', url.origin).toString(), 302);
  }
}
