// Cloudflare Worker for THE SECOND HAND — powered by free-tier Cloudflare Workers AI (env.AI)
// Uses @cf/meta/llama-4-scout-17b-16e-instruct (multimodal vision) and
// @cf/black-forest-labs/flux-2-klein-4b (sketch-conditioned image synthesis).

export interface Env {
  AI: {
    run: (model: string, input: Record<string, unknown>) => Promise<Record<string, unknown>>;
  };
  ALLOWED_ORIGINS?: string;
}

const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX_REQUESTS = 24; // ~12 full commissions (interpret + compose) per 10 min per IP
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

function resolveCorsOrigin(request: Request, env: Env): string {
  const origin = request.headers.get('Origin') || '';
  const allowed = (
    env.ALLOWED_ORIGINS ||
    'https://nativesequence.github.io,http://127.0.0.1:4173,http://localhost:4173'
  )
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (
    allowed.includes(origin) ||
    /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  ) {
    return origin;
  }
  return allowed[0] || 'https://nativesequence.github.io';
}

function corsHeaders(request: Request, env: Env): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': resolveCorsOrigin(request, env),
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
    Vary: 'Origin',
  };
}

function sanitizeText(input: unknown, maxLen = 180): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, maxLen);
}

function decodeBase64ToBytes(dataUrlOrB64: string): Uint8Array | null {
  try {
    const clean = dataUrlOrB64.replace(/^data:image\/\w+;base64,/, '');
    if (!clean || clean.length > 2_800_000) return null;
    const bin = atob(clean);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function detectImageMime(b64: string): string {
  if (b64.startsWith('iVBOR')) return 'image/png';
  if (b64.startsWith('UklGR')) return 'image/webp';
  return 'image/jpeg';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const headers = corsHeaders(request, env);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return new Response(
        JSON.stringify({
          service: 'the-second-hand-api',
          provider: 'cloudflare-workers-ai',
          models: {
            interpret: '@cf/meta/llama-4-scout-17b-16e-instruct',
            compose: '@cf/black-forest-labs/flux-2-klein-4b',
          },
          ok: true,
        }),
        { status: 200, headers }
      );
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || 'local';
    if (!checkRateLimit(clientIp)) {
      console.log(JSON.stringify({ event: 'rate_limited', path: url.pathname }));
      return new Response(
        JSON.stringify({ error: 'Rate limit exceeded. Falling back to Local Atelier Vision.' }),
        { status: 429, headers }
      );
    }

    if (request.method === 'POST' && url.pathname === '/api/interpret') {
      return handleInterpret(request, env, headers);
    }

    if (request.method === 'POST' && url.pathname === '/api/compose') {
      return handleCompose(request, env, headers);
    }

    return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers });
  },
};

async function handleInterpret(
  request: Request,
  env: Env,
  headers: Record<string, string>
): Promise<Response> {
  const started = Date.now();
  try {
    const body = (await request.json().catch(() => ({}))) as {
      imageDataUrl?: string;
      title?: string;
      description?: string;
      stance?: string;
      artistMode?: string;
    };

    const description = sanitizeText(body.description || body.title, 140);
    const stance = sanitizeText(body.stance, 16) || 'shared';
    const artistMode = sanitizeText(body.artistMode, 20) || 'painter';
    const imageUrl =
      typeof body.imageDataUrl === 'string' && body.imageDataUrl.startsWith('data:image/')
        ? body.imageDataUrl
        : '';

    if (!imageUrl || imageUrl.length > 2_800_000) {
      return new Response(JSON.stringify({ error: 'Invalid sketch payload' }), {
        status: 400,
        headers,
      });
    }

    const stanceInstruction =
      stance === 'refine'
        ? 'Stay closely faithful to the exact shapes, positions, and proportions drawn by the visitor.'
        : stance === 'reimagine'
        ? 'Treat the visitor sketch as an expressive emotional seed and take bold creative liberties with atmosphere, dramatic light, and painterly invention.'
        : 'Preserve the visitor sketch core silhouettes and layout while elevating it with rich museum lighting, depth, and atmosphere.';

    const promptText = `You are a museum artist (${artistMode} medium) studying a visitor's rough hand-drawn sketch.${
      description ? ` The visitor described their drawing as: "${description}".` : ''
    } ${stanceInstruction}
Return ONLY valid JSON with these exact keys:
- "subject": concise poetic subject description (string)
- "mood": lighting and atmosphere summary (string)
- "observationNote": honest 1-2 sentence museum artist note written in intimate FIRST PERSON ("I saw...", "I imagined...") describing specifically what you saw in their drawing and how you painted it (string)
- "imagePrompt": rich visual painting description for an image model to paint this scene in ${artistMode} style, no text or watermarks (string)
- "horizonY": number between 0.30 and 0.80 representing approximate horizon depth from top
- "structuralFidelity": integer between ${stance === 'refine' ? '88 and 96' : stance === 'reimagine' ? '62 and 78' : '78 and 90'}`;

    const aiRes = await env.AI.run('@cf/meta/llama-4-scout-17b-16e-instruct', {
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: promptText },
            { type: 'image_url', image_url: { url: imageUrl } },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 340,
      temperature: stance === 'reimagine' ? 0.72 : 0.45,
    });

    const raw =
      typeof aiRes.response === 'string'
        ? aiRes.response
        : JSON.stringify(aiRes.response || {});
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw) as Record<string, unknown>;

    console.log(
      JSON.stringify({
        event: 'interpret_ok',
        artistMode,
        stance,
        hasDescription: Boolean(description),
        ms: Date.now() - started,
      })
    );

    return new Response(
      JSON.stringify({
        subject: sanitizeText(parsed.subject, 160) || description || 'Atelier study from visitor sketch',
        mood: sanitizeText(parsed.mood, 140) || 'Sunlit museum chiaroscuro',
        observationNote:
          sanitizeText(parsed.observationNote, 320) ||
          'I studied the gesture and spatial rhythm of your sketch and translated it into layered pigment.',
        imagePrompt: sanitizeText(parsed.imagePrompt, 420) || '',
        horizonY:
          typeof parsed.horizonY === 'number'
            ? Math.max(0.28, Math.min(0.84, parsed.horizonY))
            : 0.62,
        structuralFidelity:
          typeof parsed.structuralFidelity === 'number'
            ? Math.round(Math.max(58, Math.min(97, parsed.structuralFidelity)))
            : stance === 'refine'
            ? 92
            : stance === 'reimagine'
            ? 70
            : 84,
      }),
      { status: 200, headers }
    );
  } catch (err) {
    console.log(
      JSON.stringify({
        event: 'interpret_fallback',
        error: String(err).slice(0, 200),
        ms: Date.now() - started,
      })
    );
    return new Response(JSON.stringify({ fallback: 'local' }), { status: 503, headers });
  }
}

async function handleCompose(
  request: Request,
  env: Env,
  headers: Record<string, string>
): Promise<Response> {
  const started = Date.now();
  try {
    const body = (await request.json().catch(() => ({}))) as {
      imageDataUrl?: string;
      subject?: string;
      mood?: string;
      description?: string;
      imagePrompt?: string;
      stance?: string;
      artistMode?: string;
    };

    const subject = sanitizeText(body.subject, 160) || 'painterly studio composition';
    const mood = sanitizeText(body.mood, 120) || 'warm sunlit chiaroscuro';
    const description = sanitizeText(body.description, 140);
    const imagePrompt = sanitizeText(body.imagePrompt, 360);
    const stance = sanitizeText(body.stance, 16) || 'shared';
    const artistMode = sanitizeText(body.artistMode, 20) || 'painter';

    const mediumStyle =
      artistMode === 'calligrapher'
        ? 'Traditional East Asian sumi-e black ink wash painting on warm off-white Xuan rice paper, generous open negative space, expressive calligraphy brushwork, subtle ink dilution, museum masterwork, no text, no signature, no frame'
        : artistMode === 'machine'
        ? 'Architectural museum drafting study in crisp silverpoint graphite lines with translucent Prussian cobalt blue and warm sepia ink washes on textured cotton rag paper, clean margins, museum quality, no text, no frame'
        : 'Museum-grade fine art oil painting on primed Belgian linen, thick expressive impasto brushwork in the tradition of Sargent and Turner, rich warm ochre north-window chiaroscuro light and cool ultramarine shadows, no text, no frame';

    const stanceDirective =
      stance === 'refine'
        ? 'Transform this exact line sketch directly into a finished museum painting, keeping every object, silhouette, position, and proportion in the exact same place as the reference sketch.'
        : stance === 'reimagine'
        ? 'Boldly reimagine the creative spirit of this sketch as an evocative museum painting, taking expressive artistic liberties with dramatic atmosphere, secondary details, light, and painterly composition.'
        : 'Use the reference sketch as the compositional blueprint, keeping the main subjects and horizon aligned while elevating it into a rich, luminous museum painting with volumetric light and atmospheric depth.';

    const finalPrompt = [
      stanceDirective,
      imagePrompt || `${description || subject}. ${mood}.`,
      mediumStyle,
    ]
      .filter(Boolean)
      .join(' ');

    const sketchBytes = body.imageDataUrl ? decodeBase64ToBytes(body.imageDataUrl) : null;

    // Primary: FLUX.2 Klein 4B (multi-reference sketch-conditioned 4-step image editing!)
    try {
      const form = new FormData();
      form.append('prompt', finalPrompt);
      form.append('width', '512');
      form.append('height', '640');
      form.append(
        'guidance',
        stance === 'refine' ? '4.5' : stance === 'reimagine' ? '7.2' : '5.8'
      );
      if (sketchBytes) {
        form.append(
          'input_image_0',
          new Blob([sketchBytes], { type: 'image/png' }),
          'sketch.png'
        );
      }

      const formResp = new Response(form);
      const contentType = formResp.headers.get('content-type') || 'multipart/form-data';
      const fluxRes = await env.AI.run('@cf/black-forest-labs/flux-2-klein-4b', {
        multipart: {
          body: formResp.body,
          contentType,
        },
      });

      const b64 = typeof fluxRes.image === 'string' ? fluxRes.image : '';
      if (b64) {
        const mime = detectImageMime(b64);
        console.log(
          JSON.stringify({
            event: 'compose_ok',
            model: 'flux-2-klein-4b',
            artistMode,
            stance,
            ms: Date.now() - started,
          })
        );
        return new Response(
          JSON.stringify({
            imageDataUrl: `data:${mime};base64,${b64}`,
            model: '@cf/black-forest-labs/flux-2-klein-4b',
          }),
          { status: 200, headers }
        );
      }
    } catch (fluxErr) {
      console.log(
        JSON.stringify({
          event: 'flux2_fallback_to_schnell',
          error: String(fluxErr).slice(0, 180),
        })
      );
    }

    // Secondary free Workers AI fallback: FLUX.1 Schnell (fast 4-step text-to-image guided by visual interpretation)
    const schnellRes = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', {
      prompt: finalPrompt,
      steps: 4,
    });
    const b64 = typeof schnellRes.image === 'string' ? schnellRes.image : '';
    if (!b64) {
      return new Response(JSON.stringify({ fallback: 'local' }), { status: 502, headers });
    }
    const mime = detectImageMime(b64);
    console.log(
      JSON.stringify({
        event: 'compose_ok',
        model: 'flux-1-schnell',
        artistMode,
        stance,
        ms: Date.now() - started,
      })
    );
    return new Response(
      JSON.stringify({
        imageDataUrl: `data:${mime};base64,${b64}`,
        model: '@cf/black-forest-labs/flux-1-schnell',
      }),
      { status: 200, headers }
    );
  } catch (err) {
    console.log(
      JSON.stringify({
        event: 'compose_fallback',
        error: String(err).slice(0, 200),
        ms: Date.now() - started,
      })
    );
    return new Response(JSON.stringify({ fallback: 'local' }), { status: 503, headers });
  }
}
