const MAX_FEEDBACK_BYTES = 4096;

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/feedback') {
      return handleFeedback(request);
    }

    return json({ ok: false, error: 'Not found' }, 404);
  },
} satisfies ExportedHandler;

async function handleFeedback(request: Request) {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed' }, 405, {
      Allow: 'POST',
    });
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return json({ ok: false, error: 'Expected application/json' }, 415);
  }

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_FEEDBACK_BYTES) {
    return json({ ok: false, error: 'Payload too large' }, 413);
  }

  try {
    const payload = await request.json() as {
      tool?: string;
      message?: string;
    };

    const tool = String(payload.tool || '').slice(0, 120);
    const message = String(payload.message || '').slice(0, 1000);

    if (!tool || !message) {
      return json({ ok: false, error: 'Missing tool or message' }, 400);
    }

    return json({ ok: true, received: { tool, messageLength: message.length } });
  } catch {
    return json({ ok: false, error: 'Invalid JSON payload' }, 400);
  }
}

function json(data: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...headers,
    },
  });
}
