export const onRequestPost: PagesFunction = async (context) => {
  try {
    const contentType = context.request.headers.get('content-type') || '';

    if (!contentType.includes('application/json')) {
      return json({ ok: false, error: 'Expected application/json' }, 415);
    }

    const payload = await context.request.json() as {
      tool?: string;
      message?: string;
    };

    const tool = String(payload.tool || '').slice(0, 120);
    const message = String(payload.message || '').slice(0, 1000);

    if (!tool || !message) {
      return json({ ok: false, error: 'Missing tool or message' }, 400);
    }

    // TODO: Store in Cloudflare KV/D1/R2, or forward to an email service.
    return json({ ok: true, received: { tool, messageLength: message.length } });
  } catch {
    return json({ ok: false, error: 'Invalid JSON payload' }, 400);
  }
};

export const onRequest: PagesFunction = async () => {
  return json({ ok: false, error: 'Method not allowed' }, 405);
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}
