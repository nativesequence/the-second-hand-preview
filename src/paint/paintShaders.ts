// Physically-inspired wet-paint simulation and sunlit canvas surface shaders.
// Strict NaN safety: no unguarded pow(), sqrt(), or divisions; smoothstep bounds ordered.

export const QUAD_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const GLSL_NOISE_AND_KM = /* glsl */ `
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = p * 2.03 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  // Procedural substrate tooth (0 = Belgian linen, 1 = Xuan paper, 2 = Cotton rag)
  float substrateTooth(vec2 uv, float mediumId) {
    if (mediumId < 0.5) {
      // Belgian linen warp & weft weave with organic yarn thickness variation
      vec2 grid = uv * vec2(190.0, 238.0);
      float warp = sin(grid.x * 6.2831853) * 0.5 + 0.5;
      float weft = sin(grid.y * 6.2831853) * 0.5 + 0.5;
      float slubX = vnoise(vec2(grid.x * 0.08, grid.y * 0.7));
      float slubY = vnoise(vec2(grid.x * 0.7, grid.y * 0.08));
      float weave = mix(warp * (0.75 + 0.25 * slubX), weft * (0.75 + 0.25 * slubY), 0.5);
      float macro = fbm3(uv * 18.0) * 0.18;
      return clamp(weave * 0.82 + macro, 0.0, 1.0);
    } else if (mediumId < 1.5) {
      // Xuan rice paper: organic long mulberry fibers + soft clouding
      float cloud = fbm3(uv * 14.0);
      float fiberA = vnoise(vec2(uv.x * 85.0 + cloud * 4.0, uv.y * 16.0));
      float fiberB = vnoise(vec2(uv.x * 18.0, uv.y * 92.0 + cloud * 4.0));
      float fine = vnoise(uv * 160.0);
      return clamp(cloud * 0.45 + (fiberA * 0.22 + fiberB * 0.22) + fine * 0.11, 0.0, 1.0);
    } else {
      // Cold-press architectural cotton rag
      float grain = fbm3(uv * 72.0);
      float fine = vnoise(uv * 240.0);
      float laid = sin(uv.y * 320.0) * 0.05 + 0.5;
      return clamp(grain * 0.58 + fine * 0.27 + laid * 0.15, 0.0, 1.0);
    }
  }

  // Kubelka-Munk subtractive pigment mixing (guarded against NaN/0)
  vec3 kmMix(vec3 r1, vec3 r2, float t) {
    vec3 c1 = clamp(r1, vec3(0.025), vec3(0.992));
    vec3 c2 = clamp(r2, vec3(0.025), vec3(0.992));
    float w = clamp(t, 0.0, 1.0);

    vec3 d1 = vec3(1.0) - c1;
    vec3 d2 = vec3(1.0) - c2;
    vec3 ks1 = (d1 * d1) / max(2.0 * c1, vec3(1e-4));
    vec3 ks2 = (d2 * d2) / max(2.0 * c2, vec3(1e-4));

    vec3 ks = mix(ks1, ks2, w);
    vec3 disc = max(ks * ks + 2.0 * ks, vec3(0.0));
    vec3 rMix = vec3(1.0) + ks - sqrt(disc);
    return clamp(rMix, vec3(0.015), vec3(0.995));
  }

  // Evaluates physical tool footprint in local brush space.
  // Returns vec4(coverageMask, impastoProfile, bristleGroove, edgeRidge)
  vec4 evaluateBrushFootprint(
    vec2 uv,
    vec2 center,
    vec2 dir,
    float radius,
    float aspect,
    float toolId,
    float pressure,
    float paintLoad,
    float bristleRoughness,
    float tooth,
    float strokeSeed
  ) {
    vec2 delta = uv - center;
    // Correct for 4:5 canvas aspect ratio so brushes are isotropic in world space
    delta.x *= 0.8;

    vec2 fwd = normalize(dir + vec2(1e-5, 0.0));
    vec2 right = vec2(-fwd.y, fwd.x);

    float along = dot(delta, fwd);
    float across = dot(delta, right);

    float r = max(radius, 0.0015);
    float rx = r * aspect;
    float ry = r;

    vec2 local = vec2(along / max(rx, 1e-4), across / max(ry, 1e-4));
    float dist2 = dot(local, local);

    if (dist2 > 2.25) {
      return vec4(0.0);
    }

    // Tool IDs:
    // 0 = charcoal, 1 = filbert, 2 = sable, 3 = knife, 4 = bamboo, 5 = silverpoint
    float mask = 0.0;
    float impasto = 0.0;
    float groove = 0.5;
    float ridge = 0.0;

    if (toolId < 0.5) {
      // CHARCOAL: velvety granular smudge catching linen tooth peaks
      float d = sqrt(max(dist2, 0.0));
      float base = 1.0 - smoothstep(0.35, 1.05, d);
      float grain = vnoise(uv * 260.0 + strokeSeed * 13.7);
      float toothCatch = smoothstep(0.28 - pressure * 0.16, 0.82, tooth * 0.72 + grain * 0.28);
      mask = base * toothCatch * (0.45 + 0.55 * pressure);
      impasto = mask * 0.06;
      groove = 0.5 + (tooth - 0.5) * 0.35;
    } else if (toolId < 1.5) {
      // FILBERT (Hog-bristle oil brush): creamy oil body with delicate natural bristle tracks & subtle edge bevel
      float d = sqrt(max(dist2, 0.0));
      float bristleFreq = 10.0 + bristleRoughness * 10.0;
      float bristleCoord = local.y * bristleFreq + strokeSeed * 27.3;
      float bristleWave = sin(bristleCoord + vnoise(local * 3.5 + strokeSeed * 7.0) * 1.4) * 0.5 + 0.5;
      float bristleNoise = vnoise(vec2(bristleCoord * 0.45, local.x * 2.2 + strokeSeed * 11.1));
      float bristles = mix(0.5, mix(bristleNoise, bristleWave, 0.22), 0.52);

      // Dry-brush break-up only when paint load is genuinely low
      float dryThreshold = (1.0 - paintLoad) * 0.56;
      float dryBreak = smoothstep(dryThreshold - 0.16, dryThreshold + 0.24, bristles * 0.65 + tooth * 0.45);
      float softEdge = 1.0 - smoothstep(0.42, 1.04, d + (bristles - 0.5) * 0.10);

      mask = softEdge * mix(1.0, dryBreak, 0.22 + 0.78 * (1.0 - paintLoad));

      // Gentle oil edge ridge (natural loaded brush edge without harsh corduroying)
      float flank = smoothstep(0.52, 0.90, abs(local.y)) * (1.0 - smoothstep(0.90, 1.08, abs(local.y)));
      ridge = flank * (1.0 - smoothstep(0.55, 1.05, abs(local.x))) * 0.45;
      impasto = mask * (0.45 + 0.18 * bristles + 0.35 * ridge) * (0.48 + 0.52 * paintLoad);
      groove = clamp(0.5 + (bristles - 0.5) * 0.32, 0.0, 1.0);
    } else if (toolId < 2.5) {
      // SABLE (Round fine detail oil brush): silky tapered deposit for crisp architectural & organic detail
      float d = sqrt(max(dist2, 0.0));
      float fineBristle = vnoise(vec2(local.y * 18.0 + strokeSeed * 19.0, local.x * 3.0));
      float dryBreak = smoothstep((1.0 - paintLoad) * 0.45, (1.0 - paintLoad) * 0.45 + 0.25, fineBristle * 0.55 + tooth * 0.5);
      mask = (1.0 - smoothstep(0.35, 1.0, d)) * mix(1.0, dryBreak, (1.0 - paintLoad) * 0.65);
      impasto = mask * (0.42 + 0.28 * (1.0 - d)) * (0.5 + 0.5 * paintLoad);
      groove = clamp(0.5 + (fineBristle - 0.5) * 0.22, 0.0, 1.0);
      ridge = smoothstep(0.60, 0.92, d) * (1.0 - smoothstep(0.92, 1.02, d)) * 0.22;
    } else if (toolId < 3.5) {
      // PALETTE KNIFE: razor beveled straight blade, heavy sculptural ridge!
      float bladeX = 1.0 - smoothstep(0.72, 1.0, abs(local.x));
      float bladeY = 1.0 - smoothstep(0.82, 1.02, abs(local.y));
      float scrape = vnoise(vec2(local.y * 12.0 + strokeSeed * 9.3, local.x * 2.0));
      float drySkip = smoothstep((1.0 - paintLoad) * 0.55, (1.0 - paintLoad) * 0.55 + 0.22, tooth * 0.6 + scrape * 0.4);
      mask = bladeX * bladeY * mix(1.0, drySkip, 0.4 + 0.6 * (1.0 - paintLoad));
      float edgeBead = smoothstep(0.55, 0.94, abs(local.y)) * bladeX;
      impasto = mask * (0.75 + 0.55 * edgeBead);
      groove = clamp(0.5 + (scrape - 0.5) * 0.25, 0.0, 1.0);
      ridge = edgeBead;
    } else if (toolId < 4.5) {
      // BAMBOO SUMI BRUSH: calligraphic teardrop, flying-white (feibai) bristle splits
      float taper = clamp(1.0 - local.x * 0.22, 0.55, 1.25);
      vec2 bLocal = vec2(local.x, local.y / taper);
      float d = length(bLocal);
      float hair = sin(bLocal.y * (18.0 + bristleRoughness * 26.0) + strokeSeed * 31.4) * 0.5 + 0.5;
      float hairVar = vnoise(vec2(bLocal.y * 14.0 + strokeSeed * 7.1, bLocal.x * 3.0));
      float hairs = mix(hair, hairVar, 0.48);

      // Flying-white splits appear naturally when ink load is low or brush moves briskly
      float feibai = smoothstep((1.0 - paintLoad) * 0.72, (1.0 - paintLoad) * 0.72 + 0.24, hairs * 0.78 + tooth * 0.22);
      float soft = 1.0 - smoothstep(0.55, 1.04, d + (hairs - 0.5) * 0.14);
      mask = soft * mix(1.0, feibai, clamp(1.0 - paintLoad * 0.85, 0.0, 1.0));
      impasto = mask * 0.08;
      groove = clamp(0.5 + (hairs - 0.5) * 0.55, 0.0, 1.0);
    } else {
      // SILVERPOINT / ARCHITECTURAL DRAFTING WASH
      float d = sqrt(max(dist2, 0.0));
      float crisp = 1.0 - smoothstep(0.55, 1.02, d);
      float gran = vnoise(uv * 220.0 + strokeSeed * 5.3);
      float toothMod = mix(0.85, 0.45 + 0.65 * tooth, bristleRoughness);
      mask = crisp * toothMod * (0.8 + 0.2 * gran);
      impasto = mask * 0.05;
      groove = 0.5 + (gran - 0.5) * 0.2;
    }

    return vec4(clamp(mask, 0.0, 1.0), clamp(impasto, 0.0, 1.5), clamp(groove, 0.0, 1.0), clamp(ridge, 0.0, 1.0));
  }
`;

export const INIT_ALBEDO_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uGroundColor;
  uniform float uMediumId;
  ${GLSL_NOISE_AND_KM}

  void main() {
    float tooth = substrateTooth(vUv, uMediumId);
    float macro = fbm3(vUv * 5.5);
    // Subtle natural variation across primed linen / Xuan paper / cotton rag
    vec3 col = uGroundColor * (0.965 + 0.045 * tooth + (macro - 0.5) * 0.035);
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 0.0);
  }
`;

export const INIT_STATE_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  void main() {
    // R = impasto height (0), G = wetness (0), B = bristle groove (0.5 neutral), A = ink moisture (0)
    gl_FragColor = vec4(0.0, 0.0, 0.5, 0.0);
  }
`;

export const COPY_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uSrc;
  void main() {
    gl_FragColor = texture2D(uSrc, vUv);
  }
`;

export const STAMP_ALBEDO_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uPrevAlbedo;
  uniform sampler2D uPrevState;
  uniform sampler2D uTargetMap;

  uniform vec2 uCenter;
  uniform vec2 uDir;
  uniform vec3 uColor;
  uniform float uDetailBlend;
  uniform float uRadius;
  uniform float uAspect;
  uniform float uOpacity;
  uniform float uWetness;
  uniform float uPressure;
  uniform float uPaintLoad;
  uniform float uBristleRoughness;
  uniform float uToolId;
  uniform float uMediumId;
  uniform float uStrokeSeed;

  ${GLSL_NOISE_AND_KM}

  void main() {
    vec4 prevA = texture2D(uPrevAlbedo, vUv);
    vec2 preDelta = (vUv - uCenter) * vec2(0.8, 1.0);
    float maxR = max(uRadius * max(uAspect, 1.0) * 1.55, 0.006);
    if (dot(preDelta, preDelta) > maxR * maxR) {
      gl_FragColor = prevA;
      return;
    }

    vec4 prevS = texture2D(uPrevState, vUv);
    float tooth = substrateTooth(vUv, uMediumId);
    vec4 fp = evaluateBrushFootprint(
      vUv, uCenter, uDir, uRadius, uAspect, uToolId,
      uPressure, uPaintLoad, uBristleRoughness, tooth, uStrokeSeed
    );

    float mask = fp.x;
    if (mask <= 0.001) {
      gl_FragColor = prevA;
      return;
    }

    // Wet-on-wet smudge/pickup: sample slightly behind the bristle travel path
    vec2 pullOffset = uDir * (uRadius * 0.34 * clamp(prevS.g, 0.0, 1.0));
    pullOffset.x /= 0.8;
    vec4 draggedA = texture2D(uPrevAlbedo, clamp(vUv - pullOffset, vec2(0.002), vec2(0.998)));
    float wetCarry = prevS.g * 0.32 * mask * (1.0 - uDetailBlend * 0.55);
    vec3 baseCol = mix(prevA.rgb, draggedA.rgb, wetCarry);

    // Multi-tone bristle pigment: blend brush's loaded pigment with fine local tonal detail along the stroke
    vec3 targetLocal = texture2D(uTargetMap, vUv).rgb;
    float bristleTint = (fp.z - 0.5) * 0.045;
    vec3 loadedCol = mix(uColor, targetLocal, clamp(uDetailBlend, 0.0, 0.92));
    vec3 brushCol = clamp(loadedCol + vec3(bristleTint * 0.9, bristleTint * 0.85, -bristleTint * 0.45), 0.015, 0.995);

    // Effective blend strength
    float alpha = clamp(mask * uOpacity * (0.48 + 0.52 * uPaintLoad), 0.0, 0.96);

    vec3 outRgb;
    if (uMediumId > 0.5 && uMediumId < 1.5) {
      // Sumi Ink on Xuan paper: subtractive wash
      outRgb = kmMix(baseCol, brushCol, alpha);
    } else if (uToolId < 0.5 || uToolId > 4.5) {
      // Charcoal / Silverpoint
      outRgb = kmMix(baseCol, brushCol, alpha * 0.88);
    } else {
      // Oil impasto: Kubelka-Munk subtractive mixing blended with opaque cover for refined clarity
      vec3 kmCol = kmMix(baseCol, brushCol, alpha);
      float opaqueCover = clamp(alpha * (0.34 + 0.38 * uDetailBlend + 0.25 * fp.y), 0.0, 0.84);
      outRgb = mix(kmCol, brushCol, opaqueCover);
    }

    float outAlpha = clamp(prevA.a + alpha * (1.0 - prevA.a * 0.65), 0.0, 1.0);
    gl_FragColor = vec4(clamp(outRgb, 0.0, 1.0), outAlpha);
  }
`;

export const STAMP_STATE_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uPrevState;

  uniform vec2 uCenter;
  uniform vec2 uDir;
  uniform float uRadius;
  uniform float uAspect;
  uniform float uOpacity;
  uniform float uImpasto;
  uniform float uWetness;
  uniform float uCapillaryBleed;
  uniform float uPressure;
  uniform float uPaintLoad;
  uniform float uBristleRoughness;
  uniform float uToolId;
  uniform float uMediumId;
  uniform float uStrokeSeed;

  ${GLSL_NOISE_AND_KM}

  void main() {
    vec4 prevS = texture2D(uPrevState, vUv);
    vec2 preDelta = (vUv - uCenter) * vec2(0.8, 1.0);
    float maxR = max(uRadius * max(uAspect, 1.0) * 1.55, 0.006);
    if (dot(preDelta, preDelta) > maxR * maxR) {
      gl_FragColor = prevS;
      return;
    }

    float tooth = substrateTooth(vUv, uMediumId);
    vec4 fp = evaluateBrushFootprint(
      vUv, uCenter, uDir, uRadius, uAspect, uToolId,
      uPressure, uPaintLoad, uBristleRoughness, tooth, uStrokeSeed
    );

    float mask = fp.x;
    if (mask <= 0.001) {
      gl_FragColor = prevS;
      return;
    }

    // Wet paint gets plowed/displaced slightly in brush direction
    vec2 pullOffset = uDir * (uRadius * 0.35 * clamp(prevS.g, 0.0, 1.0));
    pullOffset.x /= 0.8;
    vec4 draggedS = texture2D(uPrevState, clamp(vUv - pullOffset, vec2(0.002), vec2(0.998)));

    float baseHeight = mix(prevS.r, draggedS.r, prevS.g * 0.35 * mask);
    // Brush bristles partially flatten existing wet paint in center while depositing new ridges
    float flatten = prevS.g * mask * (1.0 - fp.w) * 0.14;
    float addedHeight = fp.y * uImpasto * uOpacity * 0.42;
    float nextHeight = clamp(baseHeight * (1.0 - flatten) + addedHeight, 0.0, 1.0);

    float nextWetness = clamp(max(prevS.g, mask * uWetness), 0.0, 1.0);
    float nextGroove = mix(prevS.b, fp.z, clamp(mask * (0.45 + 0.55 * uImpasto), 0.0, 0.92));
    float nextCapillary = clamp(max(prevS.a, mask * uCapillaryBleed * uPaintLoad), 0.0, 1.0);

    gl_FragColor = vec4(nextHeight, nextWetness, nextGroove, nextCapillary);
  }
`;

// Stage drying / ink capillary diffusion pass
export const DRY_AND_DIFFUSE_ALBEDO_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPrevAlbedo;
  uniform sampler2D uPrevState;
  uniform vec2 uTexelSize;
  uniform float uDiffuseStrength;
  uniform float uMediumId;
  ${GLSL_NOISE_AND_KM}

  void main() {
    vec4 c = texture2D(uPrevAlbedo, vUv);
    if (uDiffuseStrength <= 0.0005) {
      gl_FragColor = c;
      return;
    }
    vec4 s = texture2D(uPrevState, vUv);
    float moisture = s.a;
    if (moisture <= 0.02) {
      gl_FragColor = c;
      return;
    }

    // Anisotropic capillary bleed along Xuan paper fibers
    float fiber = substrateTooth(vUv, uMediumId);
    vec2 stepUv = uTexelSize * (1.1 + fiber * 1.4);
    vec4 n1 = texture2D(uPrevAlbedo, clamp(vUv + vec2(stepUv.x, 0.0), 0.002, 0.998));
    vec4 n2 = texture2D(uPrevAlbedo, clamp(vUv - vec2(stepUv.x, 0.0), 0.002, 0.998));
    vec4 n3 = texture2D(uPrevAlbedo, clamp(vUv + vec2(0.0, stepUv.y), 0.002, 0.998));
    vec4 n4 = texture2D(uPrevAlbedo, clamp(vUv - vec2(0.0, stepUv.y), 0.002, 0.998));
    vec4 avg = (n1 + n2 + n3 + n4) * 0.25;

    // Ink bleeds gently outward into neighboring dry fibers
    float bleed = clamp(uDiffuseStrength * moisture * (0.55 + 0.65 * fiber), 0.0, 0.35);
    vec3 outRgb = mix(c.rgb, min(c.rgb, avg.rgb * 1.015), bleed);
    float outA = max(c.a, avg.a * bleed * 0.85);
    gl_FragColor = vec4(clamp(outRgb, 0.0, 1.0), clamp(outA, 0.0, 1.0));
  }
`;

export const DRY_STATE_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPrevState;
  uniform float uWetDecay;
  uniform float uCapillaryDecay;

  void main() {
    vec4 s = texture2D(uPrevState, vUv);
    s.g = clamp(s.g * uWetDecay, 0.0, 1.0);
    s.a = clamp(s.a * uCapillaryDecay, 0.0, 1.0);
    gl_FragColor = s;
  }
`;

// Live 3D sunlit canvas surface shader with analytical Sobel impasto normals,
// raking studio light, wet-oil GGX specular, substrate weave, and Provenance X-Ray overlay!
export const CANVAS_SURFACE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vWorldTangent;
  varying vec3 vWorldBitangent;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    mat3 nMat = mat3(modelMatrix);
    vWorldNormal = normalize(nMat * normal);
    vWorldTangent = normalize(nMat * vec3(1.0, 0.0, 0.0));
    vWorldBitangent = normalize(nMat * vec3(0.0, 1.0, 0.0));
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const CANVAS_SURFACE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vWorldTangent;
  varying vec3 vWorldBitangent;

  uniform sampler2D uAlbedoMap;
  uniform sampler2D uStateMap;
  uniform sampler2D uSketchMap;

  uniform vec2 uTexelSize;
  uniform float uMediumId;
  uniform float uXrayMix;
  uniform float uTime;

  uniform vec3 uKeyLightDir;
  uniform vec3 uKeyLightColor;
  uniform vec3 uFillLightDir;
  uniform vec3 uFillLightColor;
  uniform vec3 uAmbientColor;

  ${GLSL_NOISE_AND_KM}

  float sampleCombinedHeight(vec2 uv) {
    vec2 cuv = clamp(uv, vec2(0.001), vec2(0.999));
    vec4 s = texture2D(uStateMap, cuv);
    float tooth = substrateTooth(cuv, uMediumId);
    // Fine Belgian linen weave showing through thin washes, with authentic painterly impasto on thick strokes
    float toothScale = (uMediumId < 0.5) ? 0.13 : (uMediumId < 1.5 ? 0.08 : 0.10);
    float exposedTooth = tooth * toothScale * (1.0 - clamp(s.r * 0.80, 0.0, 0.80));
    float impastoTerm = s.r * 1.12;
    float grooveTerm = (s.b - 0.5) * (0.05 + s.r * 0.28);
    return exposedTooth + impastoTerm + grooveTerm;
  }

  void main() {
    vec4 albedoTex = texture2D(uAlbedoMap, vUv);
    vec4 stateTex = texture2D(uStateMap, vUv);

    vec3 baseColor = albedoTex.rgb;
    float impasto = stateTex.r;
    float wetness = stateTex.g;
    float paintCoverage = albedoTex.a;

    // Sobel 3x3 analytical normal perturbation from combined (substrate + impasto + bristle groove)
    vec2 dx = vec2(uTexelSize.x * 1.25, 0.0);
    vec2 dy = vec2(0.0, uTexelSize.y * 1.25);

    float hTL = sampleCombinedHeight(vUv - dx + dy);
    float hT  = sampleCombinedHeight(vUv + dy);
    float hTR = sampleCombinedHeight(vUv + dx + dy);
    float hL  = sampleCombinedHeight(vUv - dx);
    float hR  = sampleCombinedHeight(vUv + dx);
    float hBL = sampleCombinedHeight(vUv - dx - dy);
    float hB  = sampleCombinedHeight(vUv - dy);
    float hBR = sampleCombinedHeight(vUv + dx - dy);

    float gradX = (hTR + 2.0 * hR + hBR) - (hTL + 2.0 * hL + hBL);
    float gradY = (hTL + 2.0 * hT + hTR) - (hBL + 2.0 * hB + hBR);

    float reliefStrength = (uMediumId < 0.5) ? 0.78 : (uMediumId < 1.5 ? 0.36 : 0.48);
    vec3 N = normalize(
      vWorldNormal
      - vWorldTangent * (gradX * reliefStrength)
      - vWorldBitangent * (gradY * reliefStrength)
    );

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 Lk = normalize(uKeyLightDir);
    vec3 Lf = normalize(uFillLightDir);

    // Diffuse lighting with subtle studio wrap so chiaroscuro feels sculptural, never harsh
    float ndlKey = max(dot(N, Lk), 0.0);
    float wrapKey = clamp((dot(N, Lk) + 0.22) / 1.22, 0.0, 1.0);
    float ndlFill = max(dot(N, Lf), 0.0);

    // Self-shadowing micro-occlusion in impasto valleys & weave crevices
    float microCavity = clamp(1.0 - (abs(gradX) + abs(gradY)) * 0.09, 0.84, 1.0);

    // Wetness-modulated GGX specular highlight (wet oil gleams cleanly under raking sunlight!)
    vec3 H = normalize(Lk + V);
    float ndh = max(dot(N, H), 0.0);
    float ndv = max(dot(N, V), 1e-4);

    float mediumBaseRough = (uMediumId < 0.5) ? 0.62 : (uMediumId < 1.5 ? 0.86 : 0.78);
    float wetGlossBoost = (uMediumId < 0.5) ? 0.44 : 0.22;
    float roughness = clamp(mediumBaseRough - wetness * wetGlossBoost - impasto * 0.08, 0.14, 0.94);
    float a = roughness * roughness;
    float a2 = a * a;
    float denom = ndh * ndh * (a2 - 1.0) + 1.0;
    float D = a2 / max(3.14159265 * denom * denom, 1e-4);
    float fresnel = 0.035 + 0.965 * pow(max(1.0 - max(dot(H, V), 0.0), 1e-4), 5.0);
    float specScale = (0.08 + 0.42 * wetness + 0.12 * impasto * paintCoverage);
    float spec = clamp(D * fresnel * ndlKey * specScale / max(4.0 * ndv * max(ndlKey, 0.08), 0.05), 0.0, 1.35);

    // Subtle secondary skylight sheen on wet peaks
    vec3 Hf = normalize(Lf + V);
    float ndhf = max(dot(N, Hf), 0.0);
    float specFill = pow(max(ndhf, 1e-4), 24.0) * wetness * 0.08;

    // Gentle sunlit gradient across the canvas from the tall left north window
    float windowFalloff = 0.90 + 0.16 * (1.0 - vUv.x) + 0.08 * vUv.y;

    // Combine lighting in linear-ish working space
    vec3 linAlbedo = pow(max(baseColor, vec3(1e-4)), vec3(2.2));
    vec3 diffuse = linAlbedo * (
      uKeyLightColor * (wrapKey * 0.86) * windowFalloff +
      uFillLightColor * (ndlFill * 0.34) +
      uAmbientColor * 0.42
    ) * microCavity;

    vec3 specular = uKeyLightColor * spec + uFillLightColor * specFill;
    vec3 lit = diffuse + specular;

    // Subtle linen stretcher-edge shadow vignette
    float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float borderAO = smoothstep(0.0, 0.022, edgeDist);
    lit *= mix(0.84, 1.0, borderAO);

    // Provenance X-Ray Overlay ("Behind every artwork, the evidence")
    if (uXrayMix > 0.001) {
      vec4 sk = texture2D(uSketchMap, vUv);
      // Sample slight neighbors for luminous gold edge halo
      float skL = texture2D(uSketchMap, clamp(vUv - vec2(uTexelSize.x * 2.5, 0.0), 0.0, 1.0)).a;
      float skR = texture2D(uSketchMap, clamp(vUv + vec2(uTexelSize.x * 2.5, 0.0), 0.0, 1.0)).a;
      float skT = texture2D(uSketchMap, clamp(vUv + vec2(0.0, uTexelSize.y * 2.5), 0.0, 1.0)).a;
      float skB = texture2D(uSketchMap, clamp(vUv - vec2(0.0, uTexelSize.y * 2.5), 0.0, 1.0)).a;
      float halo = clamp((skL + skR + skT + skB) * 0.25, 0.0, 1.0);

      // Dim the impasto gently so the underlying visitor geometry shines clearly
      lit *= mix(1.0, 0.42, uXrayMix * 0.85);

      // Subtle architectural registration grid
      vec2 reg = abs(fract(vUv * vec2(4.0, 5.0) + 0.5) - 0.5);
      float gridLine = (1.0 - smoothstep(0.003, 0.009, min(reg.x, reg.y))) * 0.08 * uXrayMix;
      vec3 goldInk = vec3(0.92, 0.72, 0.34);
      vec3 warmCharcoal = vec3(0.14, 0.12, 0.10);

      float pulse = 0.92 + 0.08 * sin(uTime * 1.8);
      lit += goldInk * (halo * 0.55 * uXrayMix * pulse + gridLine);
      lit = mix(lit, mix(warmCharcoal, goldInk * 1.25, 0.78), clamp(sk.a * uXrayMix * 0.95, 0.0, 0.95));
    }

    // Clamped ACES-inspired filmic curve + sRGB output
    lit = clamp(lit, vec3(0.0), vec3(4.0));
    vec3 mapped = (lit * (2.51 * lit + 0.03)) / max(lit * (2.43 * lit + 0.59) + 0.14, vec3(1e-4));
    vec3 srgb = pow(max(clamp(mapped, 0.0, 1.0), vec3(1e-4)), vec3(1.0 / 2.2));
    gl_FragColor = vec4(srgb, 1.0);
  }
`;
