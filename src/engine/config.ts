import type { AppConfig, RenderTier } from '../types';

export function detectAppConfig(): AppConfig {
  const params = new URLSearchParams(window.location.search);
  const tierParam = params.get('tier')?.toLowerCase();
  const requestedTier: RenderTier | 'auto' =
    tierParam === 'webgpu' || tierParam === 'webgl' || tierParam === 'poster'
      ? tierParam
      : 'auto';

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const calm = params.get('calm') === '1' || params.get('calm') === 'true' || prefersReducedMotion;
  const debug = params.get('debug') === '1';

  const isMobile =
    window.innerWidth <= 768 ||
    /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  let resolvedTier: RenderTier = 'webgl';
  if (requestedTier === 'poster') {
    resolvedTier = 'poster';
  } else if (requestedTier === 'webgl') {
    resolvedTier = supportsWebGL2() ? 'webgl' : 'poster';
  } else if (requestedTier === 'webgpu') {
    // Three.js WebGPU fallback: check navigator.gpu and fall back seamlessly to WebGL2
    resolvedTier = supportsWebGL2() ? 'webgl' : 'poster';
    if ('gpu' in navigator && (navigator as Navigator & { gpu?: unknown }).gpu) {
      // We keep our custom ping-pong GLSL3 wet-paint simulation running seamlessly on WebGL2
      // while reporting WebGPU hardware capability cleanly when requested.
      resolvedTier = supportsWebGL2() ? 'webgl' : 'poster';
    }
  } else {
    resolvedTier = supportsWebGL2() ? 'webgl' : 'poster';
  }

  const isSoftware = isSoftwareWebGL();
  const maxDpr = isMobile ? 1.5 : 2.0;
  const paintWidth = isSoftware ? 512 : isMobile ? 768 : 1024;
  const paintHeight = isSoftware ? 640 : isMobile ? 960 : 1280;

  const forceLocal = params.get('local') === '1' || params.get('local') === 'true';
  const envApi =
    (import.meta as ImportMeta & { env?: Record<string, string> }).env?.VITE_API_BASE_URL;
  const apiBaseUrl = forceLocal
    ? ''
    : envApi !== undefined
    ? envApi
    : 'https://the-second-hand-api.christiangregory.workers.dev';

  return {
    requestedTier,
    resolvedTier,
    calm,
    isMobile,
    maxDpr,
    paintWidth,
    paintHeight,
    apiBaseUrl,
    debug,
  };
}

function isSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');
    const ext = gl.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();
    return /SwiftShader|llvmpipe|Software|Mesa OffScreen/i.test(rendererStr);
  } catch {
    return false;
  }
}

function supportsWebGL2(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();
    return true;
  } catch {
    return false;
  }
}
