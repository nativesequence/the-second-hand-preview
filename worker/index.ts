// Optional Cloudflare Worker adapter for live multimodal VLM interpretation & sketch-conditioned image synthesis.
// The exhibition runs 100% locally with zero API keys by default; deploy this Worker and set VITE_API_BASE_URL
// to enable live cloud multimodal interpretation.

export interface Env {
  GEMINI_API_KEY?: string;
  OPENAI_API_KEY?: string;
  GEMINI_MODEL?: string;
  ALLOWED_ORIGIN?: string;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 16;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) return false;
  entry.count++;
  return true;
}

function corsHeaders(env: Env): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };
}

function sanitizeText(input: unknown, maxLen = 180): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, maxLen);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const headers = corsHeaders(env);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    const clientIp = request.headers.get('CF-Connecting-IP') || 'local';
    if (!checkRateLimit(clientIp)) {
      return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please pause briefly.' }), {
        status: 429,
        headers,
      });
    }

    if (request.method === 'POST' && url.pathname === '/api/interpret') {
      return handleInterpret(request, env, headers);
    }

    if (request.method === 'POST' && url.pathname === '/api/compose') {
      return handleCompose(request, env, headers);
    }

    return new Response(
      JSON.stringify({
        service: 'the-second-hand-atelier-worker',
        endpoints: ['/api/interpret', '/api/compose'],
        liveAiConfigured: Boolean(env.GEMINI_API_KEY || env.OPENAI_API_KEY),
      }),
      { status: 200, headers }
    );
  },
};

async function handleInterpret(
  request: Request,
  env: Env,
  headers: Record<string, string>
): Promise<Response> {
  if (!env.GEMINI_API_KEY) {
    return new Response(JSON.stringify({ fallback: 'local', reason: 'No GEMINI_API_KEY configured' }), {
      status: 503,
      headers,
    });
  }

  const body = (await request.json().catch(() => ({}))) as {
    imageDataUrl?: string;
    title?: string;
    artistMode?: string;
  };
  const title = sanitizeText(body.title, 100);
  const artistMode = sanitizeText(body.artistMode, 24) || 'painter';
  const base64 = (body.imageDataUrl || '').replace(/^data:image\/\w+;base64,/, '');
  if (!base64 || base64.length > 3_500_000) {
    return new Response(JSON.stringify({ error: 'Invalid or oversized sketch payload' }), {
      status: 400,
      headers,
    });
  }

  const model = env.GEMINI_MODEL || 'gemini-2.5-flash';
  const prompt = `You are a museum painter (${artistMode} medium) studying a visitor's rough sketch${
    title ? ` titled "${title}"` : ''
  }. Return STRICT JSON with keys: subject (string), mood (string), observationNote (concise honest 1-2 sentence museum note describing what geometry you perceived in the sketch), horizonY (number 0.25..0.85), structuralFidelity (number 75..95).`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(
      env.GEMINI_API_KEY
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              { inline_data: { mime_type: 'image/png', data: base64 } },
            ],
          },
        ],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.5 },
      }),
    }
  );

  if (!res.ok) {
    return new Response(JSON.stringify({ fallback: 'local', status: res.status }), {
      status: 502,
      headers,
    });
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  try {
    const parsed = JSON.parse(rawText);
    return new Response(JSON.stringify(parsed), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ fallback: 'local' }), { status: 502, headers });
  }
}

async function handleCompose(
  request: Request,
  env: Env,
  headers: Record<string, string>
): Promise<Response> {
  if (!env.OPENAI_API_KEY) {
    return new Response(JSON.stringify({ fallback: 'local', reason: 'No OPENAI_API_KEY configured' }), {
      status: 503,
      headers,
    });
  }

  const body = (await request.json().catch(() => ({}))) as {
    subject?: string;
    mood?: string;
    artistMode?: string;
  };
  const subject = sanitizeText(body.subject, 160) || 'painterly studio study';
  const mood = sanitizeText(body.mood, 120) || 'sunlit chiaroscuro';
  const modeStyle =
    body.artistMode === 'calligrapher'
      ? 'sumi-e black ink wash on warm Xuan rice paper with generous negative space'
      : body.artistMode === 'machine'
      ? 'architectural silverpoint drawing with Prussian blue and sepia washes on cotton rag paper'
      : 'museum oil painting on Belgian linen with rich impasto brushwork and warm ochre north light';

  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-image-1',
      prompt: `${subject}. ${mood}. Style: ${modeStyle}. No text, no watermark, museum exhibition quality.`,
      size: '1024x1536',
    }),
  });

  if (!res.ok) {
    return new Response(JSON.stringify({ fallback: 'local', status: res.status }), {
      status: 502,
      headers,
    });
  }

  const data = (await res.json()) as { data?: Array<{ b64_json?: string }> };
  const b64 = data.data?.[0]?.b64_json;
  if (!b64) {
    return new Response(JSON.stringify({ fallback: 'local' }), { status: 502, headers });
  }
  return new Response(JSON.stringify({ imageDataUrl: `data:image/png;base64,${b64}` }), {
    status: 200,
    headers,
  });
}
