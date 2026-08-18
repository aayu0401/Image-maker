/**
 * LUMIRA CANVAS VIDEO ENGINE v3.0
 * Photorealistic, Prompt-Responsive Canvas Animation
 * Handles any text prompt with rich, detailed scenes
 */

// ─── PROMPT SCENE CLASSIFIER ────────────────────────────────────────────────

const SCENE_PATTERNS = [
  // Cartoon & Anime — check these first (most specific)
  { keywords: ['tom and jerry', 'tom & jerry', 'looney tunes', 'bugs bunny', 'classic cartoon', 'slapstick cartoon', 'warner bros cartoon'], scene: 'cartoon_classic' },
  { keywords: ['ghibli', 'spirited away', 'totoro', 'howl', 'princess mononoke', 'kiki', 'nausicaa', 'miyazaki'], scene: 'ghibli_anime' },
  { keywords: ['dragon ball', 'naruto', 'one piece', 'bleach', 'attack on titan', 'demon slayer', 'my hero academia', 'jujutsu', 'action anime', 'ninja anime', 'shonen anime', 'energy blast', 'speed lines', 'anime fight'], scene: 'action_anime' },
  { keywords: ['pixar', 'disney 3d', 'toy story', 'finding nemo', 'moana', '3d animated movie', '3d cartoon', 'cgi animation', 'animated movie'], scene: 'pixar_3d' },
  { keywords: ['cartoon', 'anime', 'animated', 'animation', '2d', 'hand drawn'], scene: 'cartoon_classic' },
  // Environments
  { keywords: ['cyberpunk', 'neon', 'blade runner', 'night city', 'dystopian city'], scene: 'cyberpunk_city' },
  { keywords: ['space', 'galaxy', 'nebula', 'stars', 'cosmos', 'planet', 'asteroid', 'star wars'], scene: 'space' },
  { keywords: ['ocean', 'sea', 'underwater', 'coral', 'waves', 'beach', 'submarine'], scene: 'ocean' },
  { keywords: ['forest', 'jungle', 'trees', 'nature', 'woodland', 'rainforest'], scene: 'forest' },
  { keywords: ['dragon', 'fantasy', 'magic', 'wizard', 'medieval', 'epic', 'elden ring', 'dark souls'], scene: 'fantasy' },
  { keywords: ['fire', 'explosion', 'flames', 'lava', 'volcano', 'inferno', 'burning'], scene: 'fire' },
  { keywords: ['rain', 'storm', 'thunder', 'lightning', 'overcast', 'dark sky'], scene: 'storm' },
  { keywords: ['desert', 'sand', 'dune', 'oasis', 'sahara', 'wasteland', 'mars'], scene: 'desert' },
  { keywords: ['city', 'urban', 'skyline', 'manhattan', 'metropolis', 'downtown', 'street'], scene: 'city' },
  { keywords: ['horror', 'dark', 'haunted', 'zombie', 'creepy', 'blood', 'monster'], scene: 'horror' },
  { keywords: ['robot', 'mech', 'android', 'sci-fi', 'futuristic', 'transformer'], scene: 'scifi' },
  { keywords: ['sunset', 'sunrise', 'golden hour', 'dusk', 'dawn', 'horizon'], scene: 'sunset' },
  { keywords: ['snow', 'winter', 'ice', 'blizzard', 'tundra', 'arctic'], scene: 'snow' },
  { keywords: ['aurora', 'northern lights', 'borealis', 'arctic sky'], scene: 'aurora' },
  { keywords: ['deep sea', 'abyss', 'bioluminescent'], scene: 'deep_sea' },
  { keywords: ['racing', 'formula', 'drift', 'nascar', 'hyper car'], scene: 'racing' },
  { keywords: ['wedding', 'love', 'romantic', 'couple', 'romance', 'paris'], scene: 'romantic' },
  { keywords: ['war', 'battle', 'military', 'soldier', 'combat'], scene: 'war' },
  { keywords: ['mountains', 'alpine', 'himalaya', 'peaks', 'cliffs', 'canyon'], scene: 'mountains' },
];

function classifyScene(prompt) {
  const lower = prompt.toLowerCase();
  for (const { keywords, scene } of SCENE_PATTERNS) {
    if (keywords.some(kw => lower.includes(kw))) return scene;
  }
  return 'default';
}

// ─── RENDERING ENTRY POINT ───────────────────────────────────────────────────

/**
 * AI VIDEO MAKER — CANVAS ENGINE v4.0
 * High-Fidelity Prompt-Responsive Animation
 * With HDR bloom, chromatic aberration, depth-of-field,
 * atmospheric haze, and cinematic post-processing.
 */

export function renderPromptFrame(ctx, W, H, frame, totalFrames, prompt, styleName, colorGrade = 'default') {
  const scene = classifyScene(prompt + ' ' + styleName);
  const t = frame / Math.max(totalFrames, 1);
  const tick = frame / 60; // seconds elapsed

  // ── 1. Render the scene ──────────────────────────────────────────────────
  switch (scene) {
    case 'cartoon_classic':  drawCartoonClassic(ctx, W, H, tick); break;
    case 'ghibli_anime':     drawGhibliAnime(ctx, W, H, tick); break;
    case 'action_anime':     drawActionAnime(ctx, W, H, tick); break;
    case 'pixar_3d':         drawPixar3D(ctx, W, H, tick); break;
    case 'cyberpunk_city':   drawCyberpunkCity(ctx, W, H, tick); break;
    case 'space':            drawSpace(ctx, W, H, tick); break;
    case 'ocean':            drawOcean(ctx, W, H, tick); break;
    case 'forest':           drawForest(ctx, W, H, tick); break;
    case 'fantasy':          drawFantasy(ctx, W, H, tick); break;
    case 'fire':             drawFire(ctx, W, H, tick); break;
    case 'storm':            drawStorm(ctx, W, H, tick); break;
    case 'desert':           drawDesert(ctx, W, H, tick); break;
    case 'city':             drawModernCity(ctx, W, H, tick); break;
    case 'horror':           drawHorror(ctx, W, H, tick); break;
    case 'scifi':            drawSciFi(ctx, W, H, tick); break;
    case 'sunset':           drawSunset(ctx, W, H, tick); break;
    case 'snow':             drawSnow(ctx, W, H, tick); break;
    case 'aurora':           drawAurora(ctx, W, H, tick); break;
    case 'deep_sea':         drawDeepSea(ctx, W, H, tick); break;
    case 'racing':           drawRacing(ctx, W, H, tick); break;
    case 'romantic':         drawRomantic(ctx, W, H, tick); break;
    case 'war':              drawWar(ctx, W, H, tick); break;
    case 'mountains':        drawMountains(ctx, W, H, tick); break;
    default:                 drawDefault(ctx, W, H, tick, prompt); break;
  }

  // ── 2. Advanced Post-Processing Pipeline ─────────────────────────────────
  // Determine scene characteristics for post-processing
  const isCartoon = ['cartoon_classic', 'pixar_3d'].includes(scene);
  const isNight   = ['cyberpunk_city', 'space', 'horror', 'deep_sea', 'action_anime'].includes(scene);
  const isAnime   = ['ghibli_anime', 'action_anime'].includes(scene);
  const isDark    = ['horror', 'war', 'storm'].includes(scene);

  // Color grade (scene-specific first, then user override)
  if (colorGrade !== 'default') {
    applyColorGrade(ctx, W, H, colorGrade);
  } else {
    applyAutoColorGrade(ctx, W, H, scene);
  }

  // Atmospheric haze / depth cue (skip cartoons)
  if (!isCartoon) {
    applyAtmosphericHaze(ctx, W, H, scene, tick);
  }

  // HDR Bloom (bright areas) — skip flat cartoons
  if (!isCartoon) {
    applyHDRBloom(ctx, W, H, isNight ? 0.35 : 0.2);
  }

  // Chromatic aberration (subtle lens distortion)
  if (!isCartoon && !isAnime) {
    applyChromaticAberration(ctx, W, H, 1.2);
  }

  // Film grain — lighter for anime/cartoon, stronger for realistic
  const grainAmount = isCartoon ? 0.008 : (isAnime ? 0.012 : 0.022);
  applyFilmGrain(ctx, W, H, grainAmount);

  // Letterbox cinematic bars (skip anime/cartoon which fill frame)
  if (!isCartoon && !isAnime) {
    applyLetterbox(ctx, W, H);
  }

  // Vignette — stronger at night/dark
  applyVignette(ctx, W, H, isDark ? 0.82 : 0.55);

  // Scan lines — only on cyberpunk/scifi for CRT look
  if (scene === 'cyberpunk_city' || scene === 'scifi') {
    applyScanlines(ctx, W, H, tick);
  }

  // Dust / lens particles — only realistic scenes
  if (!isCartoon && !isAnime) {
    applyLensDust(ctx, W, H, tick);
  }
}

// ─── CINEMATIC POST-PROCESSING ───────────────────────────────────────────────

/**
 * Scene-aware auto color grade
 */
function applyAutoColorGrade(ctx, W, H, scene) {
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  switch (scene) {
    case 'cyberpunk_city':
      // Cool teal/magenta push
      ctx.fillStyle = 'rgba(0, 255, 220, 0.06)'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(180, 0, 255, 0.07)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'space':
      ctx.fillStyle = 'rgba(30, 0, 80, 0.12)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'forest': case 'ghibli_anime':
      ctx.fillStyle = 'rgba(10, 60, 0, 0.08)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'desert':
      ctx.fillStyle = 'rgba(255, 160, 30, 0.10)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'ocean': case 'deep_sea':
      ctx.fillStyle = 'rgba(0, 80, 180, 0.10)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'horror':
      ctx.fillStyle = 'rgba(60, 0, 0, 0.15)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'sunset': case 'romantic':
      ctx.fillStyle = 'rgba(255, 100, 20, 0.09)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'snow': case 'aurora':
      ctx.fillStyle = 'rgba(120, 180, 255, 0.07)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'action_anime':
      ctx.fillStyle = 'rgba(255, 140, 0, 0.07)'; ctx.fillRect(0, 0, W, H);
      break;
    default:
      ctx.fillStyle = 'rgba(0, 0, 40, 0.06)'; ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

/**
 * Manual color grade override
 */
function applyColorGrade(ctx, W, H, grade) {
  ctx.save();
  switch (grade) {
    case 'cyberpunk-magenta':
      ctx.fillStyle = 'rgba(200, 0, 255, 0.12)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'matrix-green':
      ctx.fillStyle = 'rgba(0, 255, 60, 0.13)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'kodachrome-warm':
      ctx.fillStyle = 'rgba(255, 140, 30, 0.13)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'noir-bw':
      ctx.globalCompositeOperation = 'saturation';
      ctx.fillStyle = 'rgba(128,128,128,1)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      break;
    case 'teal-orange':
      // Hollywood teal/orange LUT
      ctx.fillStyle = 'rgba(0, 200, 180, 0.07)'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255, 120, 30, 0.07)'; ctx.fillRect(0, 0, W, H);
      break;
    case 'horror-red':
      ctx.fillStyle = 'rgba(180, 0, 0, 0.15)'; ctx.fillRect(0, 0, W, H);
      break;
  }
  ctx.restore();
}

/**
 * HDR Bloom — brightens already-bright pixels to simulate HDR
 * Uses a lightweight approximation: draw the canvas at low opacity with multiply blend
 */
function applyHDRBloom(ctx, W, H, strength = 0.2) {
  try {
    // Get image data
    const data = ctx.getImageData(0, 0, W, H);
    const pixels = data.data;
    // Find bright pixels and accumulate to separate bloom buffer
    const bloom = new Uint8ClampedArray(pixels.length);
    for (let i = 0; i < pixels.length; i += 4) {
      const brightness = (pixels[i] * 0.299 + pixels[i+1] * 0.587 + pixels[i+2] * 0.114);
      if (brightness > 180) {
        const factor = ((brightness - 180) / 75) * strength;
        bloom[i]   = Math.min(255, pixels[i]   * factor);
        bloom[i+1] = Math.min(255, pixels[i+1] * factor);
        bloom[i+2] = Math.min(255, pixels[i+2] * factor);
        bloom[i+3] = 80;
      }
    }
    // Draw bloom as additive overlay
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.5;
    const offCanvas = new OffscreenCanvas(W, H);
    const offCtx = offCanvas.getContext('2d');
    offCtx.putImageData(new ImageData(bloom, W, H), 0, 0);
    // Simple box blur on offscreencanvas
    offCtx.filter = 'blur(6px)';
    offCtx.drawImage(offCanvas, 0, 0);
    ctx.drawImage(offCanvas, 0, 0);
    ctx.restore();
  } catch (e) {
    // OffscreenCanvas may not be available in all contexts — fallback gracefully
  }
}

/**
 * Chromatic aberration — subtle RGB channel shift simulating lens dispersion
 */
function applyChromaticAberration(ctx, W, H, px = 1.5) {
  try {
    const src = ctx.getImageData(0, 0, W, H);
    const dst = ctx.createImageData(W, H);
    const s = src.data, d = dst.data;
    const shift = Math.round(px);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = (y * W + x) * 4;
        const rX = Math.max(0, Math.min(W-1, x - shift));
        const bX = Math.max(0, Math.min(W-1, x + shift));
        const rIdx = (y * W + rX) * 4;
        const bIdx = (y * W + bX) * 4;
        d[idx]   = s[rIdx];   // red from left
        d[idx+1] = s[idx+1];  // green unchanged
        d[idx+2] = s[bIdx+2]; // blue from right
        d[idx+3] = s[idx+3];
      }
    }
    ctx.putImageData(dst, 0, 0);
  } catch (e) {}
}

/**
 * Atmospheric haze — simulates depth/fog at the horizon
 */
function applyAtmosphericHaze(ctx, W, H, scene, tick) {
  const isNight = ['cyberpunk_city','space','horror','deep_sea','action_anime'].includes(scene);
  const hazeY = H * 0.35;
  const hazeGrad = ctx.createLinearGradient(0, hazeY - 60, 0, hazeY + 120);
  if (scene === 'forest' || scene === 'ghibli_anime') {
    hazeGrad.addColorStop(0, 'rgba(180, 240, 180, 0)');
    hazeGrad.addColorStop(0.5, 'rgba(180, 240, 200, 0.10)');
    hazeGrad.addColorStop(1, 'rgba(180, 240, 180, 0)');
  } else if (isNight) {
    hazeGrad.addColorStop(0, 'rgba(0,0,0,0)');
    hazeGrad.addColorStop(0.5, 'rgba(20,0,60, 0.12)');
    hazeGrad.addColorStop(1, 'rgba(0,0,0,0)');
  } else {
    hazeGrad.addColorStop(0, 'rgba(200, 220, 255, 0)');
    hazeGrad.addColorStop(0.5, 'rgba(200, 220, 255, 0.08)');
    hazeGrad.addColorStop(1, 'rgba(200, 220, 255, 0)');
  }
  ctx.fillStyle = hazeGrad;
  ctx.fillRect(0, hazeY - 60, W, 180);
}

/**
 * Cinematic film grain — subtle noise texture
 */
function applyFilmGrain(ctx, W, H, intensity) {
  // Only sample every 2px for performance
  const imageData = ctx.getImageData(0, 0, W, H);
  const { data } = imageData;
  for (let i = 0; i < data.length; i += 8) { // skip every other pixel
    const grain = (Math.random() - 0.5) * intensity * 255;
    data[i]   = Math.min(255, Math.max(0, data[i]   + grain));
    data[i+1] = Math.min(255, Math.max(0, data[i+1] + grain));
    data[i+2] = Math.min(255, Math.max(0, data[i+2] + grain));
  }
  ctx.putImageData(imageData, 0, 0);
}

/**
 * Cinematic letterbox bars
 */
function applyLetterbox(ctx, W, H) {
  const barH = H * 0.075;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, barH);
  ctx.fillRect(0, H - barH, W, barH);
}

/**
 * Cinematic vignette — darkens edges
 */
function applyVignette(ctx, W, H, strength = 0.65) {
  const grd = ctx.createRadialGradient(W/2, H/2, H * 0.12, W/2, H/2, Math.max(W, H) * 0.78);
  grd.addColorStop(0, 'rgba(0,0,0,0)');
  grd.addColorStop(0.6, `rgba(0,0,0,${strength * 0.4})`);
  grd.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, W, H);
}

/**
 * CRT scanlines for cyberpunk/scifi scenes
 */
function applyScanlines(ctx, W, H, tick) {
  ctx.save();
  ctx.globalAlpha = 0.04;
  ctx.fillStyle = '#000';
  const lineH = 3;
  const offset = Math.floor(tick * 30) % (lineH * 2);
  for (let y = offset; y < H; y += lineH * 2) {
    ctx.fillRect(0, y, W, lineH);
  }
  // Horizontal flicker line
  const flickerY = ((tick * 67) % H);
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = 'rgba(150, 255, 200, 0.5)';
  ctx.fillRect(0, flickerY, W, 1);
  ctx.restore();
}

/**
 * Floating lens dust particles (subtle)
 */
function applyLensDust(ctx, W, H, tick) {
  ctx.save();
  ctx.globalAlpha = 0.12;
  for (let i = 0; i < 5; i++) {
    const x = pseudoRand(i * 47 + Math.floor(tick * 0.1)) * W;
    const y = pseudoRand(i * 83 + Math.floor(tick * 0.1)) * H;
    const r = 2 + pseudoRand(i * 31) * 6;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.6)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}


// ─── SCENE RENDERERS — PHOTOREALISTIC v4.0 ───────────────────────────────────

// ─── SHARED RENDER HELPERS ───────────────────────────────────────────────────

function fbm(x, y, oct = 4) {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) {
    v += a * (Math.sin(x * f * 1.7 + y * f * 0.9) * 0.5 + 0.5);
    v += a * 0.5 * (Math.sin(x * f * 3.1 - y * f * 2.3 + 1.7) * 0.5 + 0.5);
    a *= 0.5; f *= 2.1;
  }
  return v;
}

function drawGodRays(ctx, W, H, sx, sy, rgb, count, len, alpha, t) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + t * 0.04;
    const rl = len * (0.5 + 0.5 * pseudoRand(i * 37 + Math.floor(t)));
    const rw = 0.035 + pseudoRand(i * 13) * 0.07;
    const g = ctx.createLinearGradient(sx, sy, sx + Math.cos(ang) * rl, sy + Math.sin(ang) * rl);
    g.addColorStop(0, `rgba(${rgb},${alpha})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(ang - rw) * rl, sy + Math.sin(ang - rw) * rl);
    ctx.lineTo(sx + Math.cos(ang + rw) * rl, sy + Math.sin(ang + rw) * rl);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawSunDisk(ctx, x, y, r, innerColor, glowRgb, glowSize) {
  ctx.save();
  ctx.shadowBlur = glowSize; ctx.shadowColor = `rgba(${glowRgb},0.9)`;
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.3, innerColor);
  g.addColorStop(1, `rgba(${glowRgb},0.6)`);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  const corona = ctx.createRadialGradient(x, y, r, x, y, r * 2.8);
  corona.addColorStop(0, `rgba(${glowRgb},0.25)`);
  corona.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = corona;
  ctx.beginPath(); ctx.arc(x, y, r * 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawLensFlare(ctx, W, H, lx, ly, rgb, t) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const dx = W * 0.5 - lx, dy = H * 0.5 - ly;
  [0.22, 0.42, 0.65, 0.9, 1.15, 1.45].forEach((f, i) => {
    const fx = lx + dx * f, fy = ly + dy * f;
    const fr = (8 - i) * 5 + pseudoRand(i * 13) * 8;
    const fa = 0.22 - i * 0.025;
    const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr);
    fg.addColorStop(0, `rgba(${rgb},${fa})`);
    fg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();
}

function drawCloudPuff(ctx, cx, cy, r, alpha) {
  const sh = ctx.createRadialGradient(cx + r * 0.12, cy + r * 0.15, 0, cx, cy, r * 1.1);
  sh.addColorStop(0, `rgba(130,150,185,${alpha * 0.3})`);
  sh.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(cx, cy, r * 1.1, 0, Math.PI * 2); ctx.fill();
  const cg = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.28, r * 0.05, cx, cy, r);
  cg.addColorStop(0, `rgba(255,255,255,${alpha})`);
  cg.addColorStop(0.5, `rgba(232,242,255,${alpha * 0.82})`);
  cg.addColorStop(1, `rgba(200,215,240,${alpha * 0.08})`);
  ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  const hl = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.38, 0, cx - r * 0.32, cy - r * 0.38, r * 0.48);
  hl.addColorStop(0, `rgba(255,255,255,${alpha * 0.45})`);
  hl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = hl; ctx.beginPath(); ctx.arc(cx - r * 0.32, cy - r * 0.38, r * 0.48, 0, Math.PI * 2); ctx.fill();
}

function drawPhotoClouds(ctx, W, H, t, yBase, speed, count) {
  for (let i = 0; i < count; i++) {
    const cx = ((pseudoRand(i * 31) * W * 1.6 + t * speed) % (W * 1.6)) - W * 0.3;
    const cy = H * (yBase + pseudoRand(i * 17) * 0.16);
    const sc = 0.7 + pseudoRand(i) * 1.2;
    const al = 0.55 + pseudoRand(i * 7) * 0.35;
    [[0,0,52],[58,13,40],[-52,15,36],[24,-20,32],[-22,-16,28],[92,7,28],[-80,8,24]].forEach(([dx,dy,r]) => drawCloudPuff(ctx, cx + dx * sc, cy + dy * sc, r * sc, al * 0.8));
    drawCloudPuff(ctx, cx, cy, 52 * sc, al);
  }
}

// ═══════════════════════════════════════════════════════════════════
// CYBERPUNK CITY — Blade Runner neon rain metropolis
// ═══════════════════════════════════════════════════════════════════
function drawCyberpunkCity(ctx, W, H, t) {
  // Smog night sky
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.58);
  sky.addColorStop(0, '#030010');
  sky.addColorStop(0.35, '#0a0028');
  sky.addColorStop(0.75, '#180038');
  sky.addColorStop(1, '#2e0052');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // Smog bands
  for (let l = 0; l < 5; l++) {
    const sy = H * (0.2 + l * 0.065);
    const sm = ctx.createLinearGradient(0, sy - 40, 0, sy + 65);
    const h2 = l % 2 === 0 ? 280 : 190;
    sm.addColorStop(0, 'rgba(0,0,0,0)');
    sm.addColorStop(0.5, `hsla(${h2},100%,18%,${0.04 + l * 0.014})`);
    sm.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sm; ctx.fillRect(0, sy - 40, W, 105);
  }

  // Horizon city-glow
  const hg = ctx.createLinearGradient(0, H * 0.38, 0, H * 0.58);
  hg.addColorStop(0, 'rgba(0,0,0,0)');
  hg.addColorStop(0.5, 'rgba(140,0,255,0.12)');
  hg.addColorStop(1, 'rgba(255,30,140,0.18)');
  ctx.fillStyle = hg; ctx.fillRect(0, H * 0.38, W, H * 0.2);

  // Stars
  for (let i = 0; i < 120; i++) {
    const sx = pseudoRand(i * 41) * W, sy = pseudoRand(i * 19) * H * 0.42;
    ctx.fillStyle = `rgba(200,210,255,${0.12 + 0.32 * Math.abs(Math.sin(t * 1.4 + i * 2.2))})`;
    ctx.fillRect(sx, sy, pseudoRand(i) > 0.7 ? 2 : 1, 1);
  }

  // ── BACKGROUND BUILDINGS (far, dense)
  for (let i = 0; i < 60; i++) {
    const bx = (i / 60) * (W + 40) - 20;
    const bw = 12 + pseudoRand(i * 13) * 28;
    const bh = H * (0.08 + pseudoRand(i * 7) * 0.22);
    const by = H * 0.57 - bh;
    ctx.fillStyle = `hsl(${260 + pseudoRand(i) * 30},60%,${4 + pseudoRand(i * 31) * 5}%)`;
    ctx.fillRect(bx, by, bw, bh + 5);
    for (let wy = 4; wy < bh - 4; wy += 7) {
      for (let wx = 2; wx < bw - 2; wx += 6) {
        if (pseudoRand(i * 100 + wx + wy) > 0.5) {
          ctx.fillStyle = `hsla(${pseudoRand(i * wy) > 0.5 ? 290 : 185},100%,70%,${0.35 + pseudoRand(i * wx) * 0.4})`;
          ctx.fillRect(bx + wx, by + wy, 3, 2);
        }
      }
    }
  }

  // ── MID BUILDINGS (main skyline)
  for (let i = 0; i < 22; i++) {
    const bx = (i / 22) * (W + 80) - 40 + pseudoRand(i * 53) * 20;
    const bw = 40 + pseudoRand(i * 17) * 80;
    const bh = H * (0.2 + pseudoRand(i * 7) * 0.38);
    const by = H * 0.57 - bh;
    const hue = pseudoRand(i) > 0.5 ? 268 : 220;
    const lit = 6 + pseudoRand(i * 31) * 8;
    const bg2 = ctx.createLinearGradient(bx, by, bx + bw, by);
    bg2.addColorStop(0, `hsl(${hue},70%,${lit + 3}%)`);
    bg2.addColorStop(0.5, `hsl(${hue},65%,${lit}%)`);
    bg2.addColorStop(1, `hsl(${hue},70%,${lit + 2}%)`);
    ctx.fillStyle = bg2; ctx.fillRect(bx, by, bw, bh + 5);

    // Edge neon glow
    const eHue = i % 3 === 0 ? 310 : (i % 3 === 1 ? 185 : 268);
    ctx.save(); ctx.shadowBlur = 8; ctx.shadowColor = `hsla(${eHue},100%,60%,0.6)`;
    ctx.fillStyle = `hsla(${eHue},100%,60%,0.14)`;
    ctx.fillRect(bx, by, 2, bh); ctx.fillRect(bx + bw - 2, by, 2, bh);
    ctx.restore();

    // Windows
    for (let wy = 8; wy < bh - 8; wy += 14) {
      for (let wx = 4; wx < bw - 4; wx += 10) {
        if (pseudoRand(i * 200 + wx * 0.1 + wy * 0.1) > 0.28) {
          const wh2 = pseudoRand(i * wy + wx) > 0.6 ? 300 : (pseudoRand(i * wx) > 0.5 ? 190 : 60);
          const flicker = Math.sin(t * 7 + i * wx + wy) > 0.92 ? 0.1 : 1;
          ctx.save(); ctx.shadowBlur = 6; ctx.shadowColor = `hsla(${wh2},100%,70%,0.7)`;
          ctx.fillStyle = `hsla(${wh2},100%,75%,${(0.6 + pseudoRand(i * wy) * 0.3) * flicker})`;
          ctx.fillRect(bx + wx, by + wy, 6, 5);
          ctx.restore();
        }
      }
    }

    // Rooftop blink
    if (pseudoRand(i * 61) > 0.4) {
      ctx.save(); ctx.shadowBlur = 14; ctx.shadowColor = 'rgba(255,50,50,0.9)';
      ctx.fillStyle = Math.sin(t * 2 + i) > 0 ? '#ff3333' : '#330000';
      ctx.beginPath(); ctx.arc(bx + bw * 0.5, by - 4, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Neon sign
    if (pseudoRand(i * 77) > 0.55) {
      const sHue = pseudoRand(i) > 0.5 ? 310 : 185;
      const sY = by + bh * (0.1 + pseudoRand(i * 29) * 0.3);
      const flk = Math.sin(t * 9 + i * 3.7) > 0.95 ? 0.15 : 1;
      ctx.save(); ctx.globalAlpha = flk;
      ctx.shadowBlur = 28; ctx.shadowColor = `hsla(${sHue},100%,60%,0.95)`;
      ctx.strokeStyle = `hsla(${sHue},100%,65%,0.9)`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(bx + bw * 0.2, sY); ctx.lineTo(bx + bw * 0.8, sY); ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx + bw * 0.2, sY + 8); ctx.lineTo(bx + bw * 0.72, sY + 8); ctx.stroke();
      ctx.restore();
    }
  }

  // ── WET REFLECTIVE STREET
  const streetY = H * 0.57;
  const asp = ctx.createLinearGradient(0, streetY, 0, H);
  asp.addColorStop(0, '#0e0020'); asp.addColorStop(0.2, '#080015'); asp.addColorStop(1, '#030008');
  ctx.fillStyle = asp; ctx.fillRect(0, streetY, W, H - streetY);

  // Mirror reflection of buildings in wet road
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.18;
  ctx.scale(1, -1);
  ctx.drawImage(ctx.canvas, 0, -streetY * 2 - (H - streetY), W, H - streetY);
  ctx.restore();

  // Neon colour pools on asphalt
  [{ x: 0.15, c: '255,30,200', r: 90 }, { x: 0.35, c: '0,220,255', r: 70 }, { x: 0.55, c: '130,0,255', r: 80 }, { x: 0.72, c: '255,80,0', r: 60 }, { x: 0.88, c: '0,255,170', r: 65 }].forEach(({ x, c, r }, i) => {
    const sway = 4 * Math.sin(t * 1.2 + i * 1.7);
    const pg = ctx.createRadialGradient(W * x + sway, streetY + 30, 0, W * x + sway, streetY + 80, r);
    pg.addColorStop(0, `rgba(${c},0.35)`); pg.addColorStop(0.5, `rgba(${c},0.14)`); pg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pg; ctx.fillRect(0, streetY, W, H - streetY);
  });

  // Road sheen
  const sheen = ctx.createLinearGradient(0, streetY, 0, streetY + 60);
  sheen.addColorStop(0, 'rgba(100,80,180,0.18)'); sheen.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sheen; ctx.fillRect(0, streetY, W, 60);

  // Dashed lane
  ctx.setLineDash([30, 25]); ctx.strokeStyle = 'rgba(255,255,200,0.11)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(W * 0.5, streetY); ctx.lineTo(W * 0.5, H); ctx.stroke();
  ctx.setLineDash([]);

  // ── RAIN
  ctx.save();
  for (let i = 0; i < 380; i++) {
    const rx = ((pseudoRand(i * 79) * W + t * 14) % W);
    const ry = ((pseudoRand(i * 31) * H + t * 430) % H);
    const rlen = 8 + pseudoRand(i) * 14;
    ctx.strokeStyle = `rgba(140,185,255,${0.08 + pseudoRand(i * 17) * 0.18})`;
    ctx.lineWidth = pseudoRand(i * 53) > 0.8 ? 1.4 : 0.7;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - rlen * 0.18, ry + rlen); ctx.stroke();
  }
  // Splash rings
  for (let i = 0; i < 28; i++) {
    const sx = pseudoRand(i * 43) * W;
    const phase = (t * 3.2 + pseudoRand(i * 19) * 7) % 1;
    ctx.strokeStyle = `rgba(100,150,255,${(1 - phase) * 0.3})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(sx, streetY + 5 + pseudoRand(i * 23) * (H - streetY - 10), phase * 12, phase * 12 * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();

  // ── VEHICLES
  const c1x = ((t * 160 + 50) % (W + 400)) - 200;
  ctx.save(); ctx.shadowBlur = 80; ctx.shadowColor = 'rgba(255,245,200,0.8)';
  ctx.fillStyle = 'rgba(255,250,210,0.95)';
  ctx.beginPath(); ctx.arc(c1x, H * 0.68, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(c1x + 55, H * 0.68, 5, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.22;
  const beam = ctx.createLinearGradient(c1x, H * 0.68, c1x + 280, H * 0.68);
  beam.addColorStop(0, 'rgba(255,250,200,0.5)'); beam.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.moveTo(c1x, H * 0.68); ctx.lineTo(c1x + 285, H * 0.6); ctx.lineTo(c1x + 285, H * 0.76); ctx.closePath(); ctx.fill();
  ctx.restore();

  const c2x = (W + 200 - ((t * 120) % (W + 400)));
  ctx.save(); ctx.shadowBlur = 40; ctx.shadowColor = 'rgba(255,30,30,0.9)';
  ctx.fillStyle = 'rgba(255,40,40,0.95)';
  ctx.beginPath(); ctx.arc(c2x, H * 0.72, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(c2x - 50, H * 0.72, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Hovercar
  const hx = ((t * 90) % (W + 300)) - 150;
  ctx.save(); ctx.shadowBlur = 28; ctx.shadowColor = 'rgba(0,200,255,0.8)';
  ctx.fillStyle = 'rgba(0,220,255,0.9)'; ctx.beginPath(); ctx.ellipse(hx, H * 0.32, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Neon signs
  [[W * 0.12, H * 0.42, '东 TOKYO 京', 310], [W * 0.68, H * 0.39, 'CYBER ZONE', 185], [W * 0.42, H * 0.46, 'NEXUS-7', 60]].forEach(([x, y, txt, h3]) => {
    const flk = Math.sin(t * 11 + x * 0.01) > 0.92 ? 0.1 : 1;
    ctx.save(); ctx.globalAlpha = flk;
    ctx.shadowBlur = 22 + 10 * Math.abs(Math.sin(t * 3)); ctx.shadowColor = `hsla(${h3},100%,62%,0.9)`;
    ctx.fillStyle = `hsla(${h3},100%,72%,0.95)`;
    ctx.font = `bold ${Math.round(y * 0.065 + 14)}px 'Courier New',monospace`;
    ctx.fillText(txt, x, y); ctx.restore();
  });
}

// ═══════════════════════════════════════════════════════════════════
// SPACE — deep cosmos with volumetric nebula
// ═══════════════════════════════════════════════════════════════════
function drawSpace(ctx, W, H, t) {
  ctx.fillStyle = '#020308'; ctx.fillRect(0, 0, W, H);

  // Multi-layer nebula clouds
  [{ x: 0.25, y: 0.3, r: 0.5, h: 220 }, { x: 0.7, y: 0.5, r: 0.45, h: 280 }, { x: 0.5, y: 0.65, r: 0.4, h: 180 }, { x: 0.15, y: 0.7, r: 0.3, h: 340 }].forEach(({ x, y, r, h: nh }, ni) => {
    for (let p = 0; p < 18; p++) {
      const px = W * x + (pseudoRand(ni * 100 + p * 7) - 0.5) * W * r * 2;
      const py = H * y + (pseudoRand(ni * 200 + p * 11) - 0.5) * H * r * 1.5;
      const pr = W * r * (0.1 + pseudoRand(ni * p + 3) * 0.25);
      const pa = 0.04 + pseudoRand(ni * p + 7) * 0.08;
      const hShift = (pseudoRand(ni * p + 13) - 0.5) * 40;
      const ng = ctx.createRadialGradient(px, py, 0, px, py, pr);
      ng.addColorStop(0, `hsla(${nh + hShift},90%,55%,${pa})`);
      ng.addColorStop(0.5, `hsla(${nh + hShift + 20},80%,45%,${pa * 0.5})`);
      ng.addColorStop(1, 'transparent');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = ng; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
  });

  // 4-layer parallax star field
  [[600, 0, 0.7, 0.3], [250, 0.3, 1.1, 0.5], [100, 0.8, 1.7, 0.7], [40, 2.0, 2.6, 0.9]].forEach(([count, spd, sz, br], layer) => {
    for (let i = 0; i < count; i++) {
      const sx = ((pseudoRand(i * (layer + 7) * 31) * W + t * spd * 60) % W);
      const sy = pseudoRand(i * (layer + 13) * 17) * H;
      const twinkle = br * (0.6 + 0.4 * Math.sin(t * 2.3 + i * 1.7 + layer));
      const starSz = sz * (0.5 + pseudoRand(i * layer + 29) * 0.5);
      ctx.fillStyle = `rgba(245,248,255,${twinkle})`;
      ctx.beginPath(); ctx.arc(sx, sy, starSz, 0, Math.PI * 2); ctx.fill();
      if (starSz > 2 && twinkle > 0.7) {
        ctx.save(); ctx.globalAlpha = twinkle * 0.35;
        ctx.strokeStyle = `rgba(240,245,255,1)`; ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(sx - starSz * 3, sy); ctx.lineTo(sx + starSz * 3, sy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sx, sy - starSz * 3); ctx.lineTo(sx, sy + starSz * 3); ctx.stroke();
        ctx.restore();
      }
    }
  });

  // Ringed gas giant
  const px = W * 0.72, py = H * 0.35, pr = H * 0.145;
  ctx.save();
  for (let g = 0; g < 4; g++) {
    const gg = ctx.createRadialGradient(px, py, pr, px, py, pr + g * 25);
    gg.addColorStop(0, 'rgba(200,130,60,0.12)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(px, py, pr + g * 25, 0, Math.PI * 2); ctx.fill();
  }
  for (let b = 0; b < 8; b++) {
    const bandY = py - pr + (b / 8) * pr * 2;
    const bHue = 25 + b * 8;
    ctx.fillStyle = `hsl(${bHue},60%,${28 + b % 3 * 8}%)`;
    ctx.save(); ctx.beginPath(); ctx.ellipse(px, py, pr, pr, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillRect(px - pr, bandY, pr * 2, pr * 0.28);
    ctx.restore();
  }
  const sg = ctx.createRadialGradient(px - pr * 0.35, py - pr * 0.35, pr * 0.05, px, py, pr);
  sg.addColorStop(0, 'rgba(255,210,150,0.28)'); sg.addColorStop(0.8, 'rgba(0,0,0,0.28)'); sg.addColorStop(1, 'rgba(0,0,0,0.8)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(px, py, pr, pr, 0, 0, Math.PI * 2); ctx.fill();
  for (let rng = 0; rng < 3; rng++) {
    const rM = pr * (1.5 + rng * 0.3), rN = rM * 0.22;
    const rg = ctx.createLinearGradient(px - rM, py, px + rM, py);
    rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(0.3, `rgba(200,160,80,${0.5 - rng * 0.12})`); rg.addColorStop(0.5, `rgba(240,200,120,${0.3 - rng * 0.08})`); rg.addColorStop(0.7, `rgba(200,160,80,${0.5 - rng * 0.12})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.strokeStyle = rg; ctx.lineWidth = rN;
    ctx.beginPath(); ctx.ellipse(px, py + pr * 0.45, rM, rN, -0.15, 0, Math.PI); ctx.stroke();
  }
  ctx.restore();

  // Blue moon
  const mx = W * 0.28, my = H * 0.22, mr = H * 0.06;
  const mg = ctx.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, 0, mx, my, mr);
  mg.addColorStop(0, '#d0e8ff'); mg.addColorStop(0.6, '#8ab4cc'); mg.addColorStop(1, '#1a3040');
  ctx.save(); ctx.shadowBlur = 30; ctx.shadowColor = 'rgba(150,200,255,0.5)';
  ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Spaceship with engine trail
  const shipX = ((t * 70 + 200) % (W + 500)) - 250;
  const shipY = H * 0.55 + 15 * Math.sin(t * 0.7);
  ctx.save(); ctx.translate(shipX, shipY);
  ctx.globalCompositeOperation = 'screen';
  for (let tr = 0; tr < 40; tr++) {
    const ta = (1 - tr / 40) * 0.14;
    ctx.fillStyle = `rgba(100,200,255,${ta})`;
    ctx.fillRect(-tr * 4 - 4, -3, 5, 6);
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#c0d0e8';
  ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-25, -14); ctx.lineTo(-18, 0); ctx.lineTo(-25, 14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8090b0'; ctx.beginPath(); ctx.ellipse(-5, 0, 20, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(80,200,255,0.8)'; ctx.beginPath(); ctx.ellipse(18, -4, 12, 6, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 25; ctx.shadowColor = 'rgba(100,200,255,0.9)';
  ctx.fillStyle = 'rgba(100,220,255,0.9)'; ctx.beginPath(); ctx.ellipse(-25, 0, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Shooting stars
  for (let i = 0; i < 4; i++) {
    const stP = (t * (0.6 + i * 0.3) + pseudoRand(i * 91) * 8) % 8;
    if (stP < 1.5) {
      const stX = pseudoRand(i * 43) * W - stP * 200;
      const stY = pseudoRand(i * 29) * H * 0.5 + stP * 80;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const stG = ctx.createLinearGradient(stX, stY, stX + 140, stY - 50);
      stG.addColorStop(0, 'rgba(255,255,255,0.9)'); stG.addColorStop(0.5, 'rgba(200,220,255,0.4)'); stG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.strokeStyle = stG; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(stX, stY); ctx.lineTo(stX + 140, stY - 50); ctx.stroke();
      ctx.restore();
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// OCEAN — photorealistic open ocean
// ═══════════════════════════════════════════════════════════════════
function drawOcean(ctx, W, H, t) {
  const phase = 0.5 + 0.5 * Math.sin(t * 0.08);

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.52);
  sky.addColorStop(0, `hsl(${210 + phase * 10},70%,${12 + phase * 8}%)`);
  sky.addColorStop(0.4, `hsl(${200 + phase * 15},65%,${25 + phase * 10}%)`);
  sky.addColorStop(0.8, `hsl(${180 + phase * 30},60%,${40 + phase * 15}%)`);
  sky.addColorStop(1, `hsl(${165 + phase * 40},55%,${50 + phase * 15}%)`);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.52);

  drawPhotoClouds(ctx, W, H, t, 0.05, 6, 5);

  const sunX = W * 0.62, sunY = H * 0.22;
  drawSunDisk(ctx, sunX, sunY, H * 0.045, '#fff7e0', '255,180,60', 80);
  drawGodRays(ctx, W, H, sunX, sunY, '255,200,80', 12, W * 0.7, 0.04, t);
  drawLensFlare(ctx, W, H, sunX, sunY, '255,220,100', t);

  // Sun glitter path
  for (let i = 0; i < 200; i++) {
    const gx = sunX + (pseudoRand(i * 37) - 0.5) * 200 * (1 + pseudoRand(i * 7));
    const gy = H * 0.52 + pseudoRand(i * 19) * H * 0.48;
    const gpha = Math.sin(t * 4 + i * 1.3) * 0.5 + 0.5;
    if (gpha > 0.3) { ctx.fillStyle = `rgba(255,240,180,${(gpha - 0.3) * 0.7})`; ctx.fillRect(gx, gy, 1 + pseudoRand(i) * 2.5, 0.5); }
  }

  const horizY = H * 0.52;

  // Ocean base
  const water = ctx.createLinearGradient(0, horizY, 0, H);
  water.addColorStop(0, `hsl(${200 + phase * 15},65%,${28 + phase * 8}%)`);
  water.addColorStop(0.3, 'hsl(195,70%,18%)'); water.addColorStop(0.7, 'hsl(210,75%,12%)'); water.addColorStop(1, 'hsl(215,80%,6%)');
  ctx.fillStyle = water; ctx.fillRect(0, horizY, W, H - horizY);

  // Horizon reflection
  const hr = ctx.createLinearGradient(0, horizY, 0, horizY + 40);
  hr.addColorStop(0, `hsla(${170 + phase * 40},70%,60%,0.32)`); hr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hr; ctx.fillRect(0, horizY, W, 40);

  // Wave layers
  for (let layer = 5; layer >= 0; layer--) {
    const wy = horizY + (H - horizY) * ((layer + 0.5) / 6);
    const amp = 2 + layer * 4, freq = 0.008 - layer * 0.0008, spd = 1 + layer * 0.5;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, wy);
    for (let x = 0; x <= W; x += 3) {
      const wwy = wy + amp * Math.sin(x * freq + t * spd) + amp * 0.5 * Math.sin(x * freq * 2.1 - t * spd * 1.3 + 1.5) + amp * 0.3 * Math.sin(x * freq * 0.5 + t * 0.3);
      ctx.lineTo(x, wwy);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    const wg = ctx.createLinearGradient(0, wy - amp, 0, wy + 20);
    wg.addColorStop(0, `hsla(${195 + phase * 10},65%,${55 + layer * 3}%,0.22)`);
    wg.addColorStop(0.3, `hsla(${195 + phase * 10},65%,${30 + layer * 2}%,${0.06 + layer * 0.04})`);
    wg.addColorStop(1, `hsla(${195 + phase * 10},65%,${15 + layer}%,${(0.06 + layer * 0.04) * 0.5})`);
    ctx.fillStyle = wg; ctx.fill();
    ctx.strokeStyle = `rgba(220,240,255,${0.1 + layer * 0.05})`; ctx.lineWidth = 1 + layer * 0.3; ctx.setLineDash([8 + layer * 3, 6 + layer * 2]); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }

  // Seagulls
  for (let i = 0; i < 8; i++) {
    const bx = ((pseudoRand(i * 61) * W + t * (20 + i * 10)) % W);
    const by = H * 0.15 + pseudoRand(i * 23) * H * 0.25;
    const flap = Math.sin(t * 3 + i * 1.7) * 0.4;
    ctx.save(); ctx.translate(bx, by); ctx.strokeStyle = 'rgba(30,30,40,0.7)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-4, flap * -6, 0, 0); ctx.quadraticCurveTo(4, flap * -6, 8, 0); ctx.stroke();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// FOREST — enchanted cinematic forest
// ═══════════════════════════════════════════════════════════════════
function drawForest(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.45);
  sky.addColorStop(0, '#1a3a5c'); sky.addColorStop(0.4, '#2d6a4f'); sky.addColorStop(1, '#40916c');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.45);

  // Hazy bg mountains
  for (let l = 0; l < 6; l++) {
    ctx.fillStyle = `rgba(30,80,50,${0.08 + l * 0.06})`;
    ctx.beginPath(); ctx.moveTo(0, H * 0.45);
    for (let x = 0; x <= W; x += 15) { ctx.lineTo(x, H * 0.45 - fbm(x * 0.002 + l * 10, l * 5) * H * (0.1 + l * 0.02)); }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  }

  // Ground
  const ground = ctx.createLinearGradient(0, H * 0.6, 0, H);
  ground.addColorStop(0, '#1a4a22'); ground.addColorStop(0.3, '#123318'); ground.addColorStop(0.7, '#0c2410'); ground.addColorStop(1, '#060f08');
  ctx.fillStyle = ground; ctx.fillRect(0, H * 0.6, W, H);

  // Moss patches
  for (let i = 0; i < 60; i++) {
    const gx = pseudoRand(i * 43) * W, gy = H * 0.65 + pseudoRand(i * 29) * H * 0.3;
    ctx.fillStyle = `hsla(${110 + pseudoRand(i * 17) * 30},55%,${15 + pseudoRand(i * 7) * 10}%,0.5)`;
    ctx.beginPath(); ctx.ellipse(gx, gy, 5 + pseudoRand(i) * 25, (5 + pseudoRand(i) * 25) * 0.38, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Tree layers
  [{ count: 6, yB: 0.62, hM: 0.6, hue: 100, lit: 12, sw: 0.4, al: 0.7 }, { count: 9, yB: 0.67, hM: 0.75, hue: 108, lit: 18, sw: 0.5, al: 0.85 }, { count: 12, yB: 0.73, hM: 0.85, hue: 115, lit: 24, sw: 0.7, al: 0.92 }, { count: 8, yB: 0.78, hM: 1.0, hue: 122, lit: 30, sw: 1.0, al: 1.0 }].forEach(({ count, yB, hM, hue, lit, sw, al }, li) => {
    for (let i = 0; i < count; i++) {
      const tx = (i / count) * (W + 60) - 30 + pseudoRand(i * li * 7 + 13) * (W / count * 0.6);
      const th = H * (0.35 + pseudoRand(i * li + 7) * 0.25) * hM;
      const tw = th * (0.35 + pseudoRand(i * li + 3) * 0.25);
      const ty = H * yB;
      const sway = sw * 8 * Math.sin(t * 0.6 + i * 1.8 + li * 0.9) + sw * 4 * Math.sin(t * 1.3 + i * 0.7);
      ctx.save(); ctx.globalAlpha = al;
      // Trunk
      const tg = ctx.createLinearGradient(tx - 8, ty, tx + 8, ty);
      tg.addColorStop(0, `hsl(25,45%,${8 + li * 3}%)`); tg.addColorStop(0.5, `hsl(25,40%,${12 + li * 2}%)`); tg.addColorStop(1, `hsl(25,45%,${7 + li * 2}%)`);
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.moveTo(tx - 9, ty); ctx.bezierCurveTo(tx - 7 + sway * 0.3, ty - th * 0.3, tx - 5 + sway * 0.7, ty - th * 0.6, tx + sway, ty - th * 0.85); ctx.bezierCurveTo(tx + 5 + sway * 0.7, ty - th * 0.6, tx + 7 + sway * 0.3, ty - th * 0.3, tx + 9, ty); ctx.closePath(); ctx.fill();
      const cY = ty - th * 0.78;
      // Canopy shadow, mid, light layers
      ctx.fillStyle = `hsla(${hue - 15},55%,${lit - 5}%,0.9)`;
      ctx.beginPath(); ctx.ellipse(tx + sway + 8, cY + 15, tw * 1.05, tw * 0.7, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `hsla(${hue},60%,${lit}%,0.95)`;
      ctx.beginPath(); ctx.ellipse(tx + sway, cY, tw, tw * 0.65, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `hsla(${hue + 8},60%,${lit + 12}%,0.8)`;
      ctx.beginPath(); ctx.ellipse(tx + sway - tw * 0.15, cY - tw * 0.1, tw * 0.7, tw * 0.5, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });

  // God rays
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 14; i++) {
    const angle = (-0.5 + i * 0.08) + 0.03 * Math.sin(t * 0.4 + i);
    const rayW = 18 + pseudoRand(i * 37) * 30;
    const rayA = (0.025 + pseudoRand(i) * 0.04) * (0.7 + 0.3 * Math.sin(t * 0.3 + i));
    const rg = ctx.createLinearGradient(W * 0.5 + angle * H, -H * 0.1, W * 0.5 + angle * H * 1.5, H * 0.7);
    rg.addColorStop(0, `rgba(220,255,200,${rayA})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.save(); ctx.transform(1, 0, angle * 0.3, 1, 0, 0);
    ctx.fillRect(W * 0.5 + angle * H - rayW / 2, -H * 0.1, rayW, H * 0.8);
    ctx.restore();
  }
  ctx.restore();

  // Mist layers
  for (let l = 0; l < 5; l++) {
    const mx = ((pseudoRand(l * 37) * W * 2 + t * (6 + l * 3)) % (W * 2)) - W * 0.5;
    const my = H * (0.5 + l * 0.08) + 5 * Math.sin(t * 0.4 + l);
    const mG = ctx.createRadialGradient(mx, my, 0, mx, my, W * (0.5 + pseudoRand(l * 7) * 0.8) * 0.5);
    mG.addColorStop(0, `rgba(220,240,230,${0.06 + l * 0.015})`); mG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mG; ctx.fillRect(0, my - 60, W, 120);
  }

  // Fireflies
  for (let i = 0; i < 60; i++) {
    const orb = pseudoRand(i * 53) * Math.PI * 2;
    const r2 = 15 + pseudoRand(i * 29) * 40;
    const bx = pseudoRand(i * 67) * W, by = H * 0.55 + pseudoRand(i * 41) * H * 0.4;
    const fx = bx + Math.cos(orb + t * (0.4 + pseudoRand(i) * 0.6)) * r2;
    const fy = by + Math.sin(orb + t * (0.3 + pseudoRand(i * 7) * 0.5)) * r2 * 0.5;
    const pulse = Math.sin(t * (2 + pseudoRand(i) * 3) + i * 2.3) * 0.5 + 0.5;
    if (pulse > 0.3) {
      ctx.save(); ctx.shadowBlur = 14; ctx.shadowColor = `rgba(180,255,100,${(pulse - 0.3) * 0.8})`;
      ctx.fillStyle = `rgba(200,255,120,${(pulse - 0.3) * 0.8})`;
      ctx.beginPath(); ctx.arc(fx, fy, 2 + pulse * 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// SUNSET — golden hour, volumetric sky
// ═══════════════════════════════════════════════════════════════════
function drawSunset(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.65);
  sky.addColorStop(0, '#12006a'); sky.addColorStop(0.15, '#4a0080'); sky.addColorStop(0.3, '#a0006a'); sky.addColorStop(0.5, '#e05010'); sky.addColorStop(0.7, '#ff8020'); sky.addColorStop(0.85, '#ffb040'); sky.addColorStop(1, '#ffd060');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.65);

  // Sunset clouds
  for (let i = 0; i < 7; i++) {
    const cx = ((pseudoRand(i * 31) * W * 1.5 + t * 4) % (W * 1.5)) - W * 0.25;
    const cy = H * (0.08 + pseudoRand(i * 17) * 0.3);
    const sc = 0.8 + pseudoRand(i) * 1.4;
    const inf = 1 - Math.abs(cx - W * 0.5) / W;
    const cH = 25 + inf * 15, cL = 55 + inf * 20;
    [[0,0,55],[60,14,42],[-55,16,38],[25,-22,34],[-22,-18,30],[90,6,30]].forEach(([dx, dy, r]) => {
      const sg2 = ctx.createRadialGradient(cx + dx * sc - r * 0.28, cy + dy * sc - r * 0.28, 0, cx + dx * sc, cy + dy * sc, r * sc);
      sg2.addColorStop(0, `hsl(${cH},80%,${cL}%)`); sg2.addColorStop(0.5, `hsl(${cH - 5},75%,${cL - 10}%)`); sg2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg2; ctx.beginPath(); ctx.arc(cx + dx * sc, cy + dy * sc, r * sc, 0, Math.PI * 2); ctx.fill();
    });
  }

  const sunX = W * 0.5, sunY = H * 0.64;
  drawSunDisk(ctx, sunX, sunY, H * 0.05, '#fff5d0', '255,160,30', 120);
  drawGodRays(ctx, W, H, sunX, sunY, '255,200,80', 16, W * 0.8, 0.06, t);
  drawLensFlare(ctx, W, H, sunX, sunY, '255,220,100', t);

  // Terrain silhouette
  ctx.fillStyle = '#1a0a00'; ctx.fillRect(0, H * 0.65, W, H);
  ctx.fillStyle = 'rgba(10,4,0,0.95)';
  ctx.beginPath(); ctx.moveTo(0, H * 0.65);
  for (let x = 0; x <= W; x += 8) { ctx.lineTo(x, H * 0.65 - fbm(x * 0.003, 0) * H * 0.06); }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // Tree silhouettes
  for (let i = 0; i < 35; i++) {
    const tx = pseudoRand(i * 47) * W;
    const th = H * (0.05 + pseudoRand(i * 31) * 0.12), tw = th * 0.4;
    const ty = H * (0.63 + pseudoRand(i * 13) * 0.03) - th;
    ctx.fillStyle = `rgba(5,2,0,${0.9 + pseudoRand(i) * 0.1})`;
    ctx.beginPath(); ctx.moveTo(tx, ty + th); ctx.lineTo(tx + tw, ty + th); ctx.lineTo(tx + tw / 2, ty); ctx.closePath(); ctx.fill();
    ctx.fillRect(tx + tw * 0.4, ty + th, tw * 0.2, th * 0.3);
  }

  // Lake reflection
  const lakeG = ctx.createLinearGradient(W * 0.2, H * 0.7, W * 0.2, H * 0.85);
  lakeG.addColorStop(0, 'rgba(255,120,20,0.3)'); lakeG.addColorStop(0.5, 'rgba(200,60,10,0.14)'); lakeG.addColorStop(1, 'rgba(0,0,0,0.8)');
  ctx.fillStyle = lakeG; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.8, W * 0.32, H * 0.07, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const rP = (t * 0.8 + i * 0.7) % 3;
    ctx.strokeStyle = `rgba(255,150,30,${(1 - rP / 3) * 0.18})`; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(W * (0.35 + pseudoRand(i * 37) * 0.3), H * 0.8, rP * 25, rP * 5, 0, 0, Math.PI * 2); ctx.stroke();
  }
}

// ═══════════════════════════════════════════════════════════════════
// FANTASY — epic dragon realm
// ═══════════════════════════════════════════════════════════════════
function drawFantasy(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
  sky.addColorStop(0, '#050010'); sky.addColorStop(0.2, '#100030'); sky.addColorStop(0.5, '#1a0040'); sky.addColorStop(0.8, '#0d1530'); sky.addColorStop(1, '#081a20');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // Magic nebula
  [{ x: 0.3, y: 0.2, h: 280, r: 0.4 }, { x: 0.7, y: 0.3, h: 200, r: 0.35 }, { x: 0.5, y: 0.5, h: 320, r: 0.3 }].forEach(({ x, y, h: mh, r }) => {
    const mg = ctx.createRadialGradient(W * x, H * y, 0, W * x, H * y, W * r);
    mg.addColorStop(0, `hsla(${mh},90%,55%,0.12)`); mg.addColorStop(0.5, `hsla(${mh + 30},80%,40%,0.06)`); mg.addColorStop(1, 'transparent');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = mg; ctx.fillRect(0, 0, W, H); ctx.restore();
  });

  // Stars
  for (let i = 0; i < 400; i++) {
    const sx = pseudoRand(i * 37) * W, sy = pseudoRand(i * 19) * H * 0.65;
    ctx.fillStyle = `rgba(200,210,255,${(0.2 + 0.6 * Math.abs(Math.sin(t * 1.5 + i))) * (0.3 + pseudoRand(i * 7) * 0.7)})`;
    ctx.fillRect(sx, sy, pseudoRand(i * 53) > 0.8 ? 2 : 1, 1);
  }

  // Moon
  const moonX = W * 0.2, moonY = H * 0.18, moonR = H * 0.09;
  const moonG = ctx.createRadialGradient(moonX - moonR * 0.3, moonY - moonR * 0.3, 0, moonX, moonY, moonR);
  moonG.addColorStop(0, '#fffbe0'); moonG.addColorStop(0.5, '#d4c870'); moonG.addColorStop(1, 'rgba(180,140,60,0)');
  ctx.save(); ctx.shadowBlur = 100; ctx.shadowColor = 'rgba(220,200,100,0.4)';
  ctx.fillStyle = moonG; ctx.beginPath(); ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(220,200,120,0.18)'; ctx.lineWidth = moonR * 0.6;
  ctx.beginPath(); ctx.ellipse(moonX, moonY + moonR * 0.3, moonR * 1.8, moonR * 0.25, -0.1, 0, Math.PI * 2); ctx.stroke();
  drawGodRays(ctx, W, H, moonX, moonY, '220,200,100', 8, W * 0.5, 0.04, t);
  ctx.restore();

  // Mountains
  for (let ml = 0; ml < 7; ml++) {
    ctx.fillStyle = `hsla(${250 + ml * 5},60%,${8 + ml * 4}%,${0.12 + ml * 0.1})`;
    ctx.beginPath(); ctx.moveTo(-50, H * 0.6);
    for (let x = -50; x <= W + 50; x += 20) {
      const mh = H * (0.18 + pseudoRand(x * 0.003 + ml * 10) * 0.28) * (1 - ml * 0.07);
      ctx.lineTo(x, H * 0.6 - mh + fbm(x * 0.002 + ml * 5, ml * 3) * H * 0.04);
    }
    ctx.lineTo(W + 50, H); ctx.lineTo(-50, H); ctx.closePath(); ctx.fill();
  }

  // Castle
  const caX = W * 0.62, caY = H * 0.28, caW = W * 0.2, caH = H * 0.3;
  ctx.fillStyle = 'rgba(10,5,25,0.98)'; ctx.fillRect(caX, caY + caH * 0.1, caW, caH * 0.9);
  [[0, 0, 0.12, 1.0], [0.42, -0.1, 0.14, 0.9], [0.82, 0, 0.11, 0.95]].forEach(([rx, ry, rw, rh]) => {
    const tw = caW * rw, tx = caX + caW * rx, ty = caY + caH * ry;
    ctx.fillRect(tx, ty, tw, caH * rh + caH * 0.1);
    ctx.beginPath(); ctx.moveTo(tx + tw / 2, ty - caH * 0.12); ctx.lineTo(tx, ty - caH * 0.04); ctx.lineTo(tx + tw, ty - caH * 0.04); ctx.closePath(); ctx.fill();
  });
  for (let wy = 0; wy < 6; wy++) for (let wx = 0; wx < 3; wx++) {
    const wb = 0.5 + 0.5 * Math.sin(t * 1.5 + wy * wx * 0.7);
    ctx.save(); ctx.shadowBlur = 18; ctx.shadowColor = `rgba(255,200,50,${wb})`;
    ctx.fillStyle = `rgba(255,${170 + wb * 60},40,${0.6 + wb * 0.3})`;
    ctx.beginPath(); ctx.arc(caX + caW * (0.2 + wx * 0.28), caY + caH * (0.2 + wy * 0.12), 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Dragon
  const dx = ((t * 85) % (W + 600)) - 300;
  const dy = H * 0.3 + 35 * Math.sin(t * 1.0) + 18 * Math.sin(t * 2.3 + 1);
  const wFlap = Math.sin(t * 3.5) * 0.7;
  ctx.save(); ctx.translate(dx, dy);
  // Aura
  const dA = ctx.createRadialGradient(0, 0, 0, 0, 0, 120);
  dA.addColorStop(0, 'rgba(200,0,0,0.08)'); dA.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = dA; ctx.fillRect(-120, -120, 240, 240);
  // Body
  const bG = ctx.createRadialGradient(-10, -5, 5, 0, 0, 60);
  bG.addColorStop(0, '#cc0000'); bG.addColorStop(0.5, '#8b0000'); bG.addColorStop(1, '#3d0000');
  ctx.fillStyle = bG; ctx.beginPath(); ctx.ellipse(0, 0, 60, 20, 0.1, 0, Math.PI * 2); ctx.fill();
  // Belly
  ctx.fillStyle = 'rgba(200,100,30,0.5)'; ctx.beginPath(); ctx.ellipse(0, 8, 35, 12, 0, 0, Math.PI * 2); ctx.fill();
  // Wings
  [-1, 1].forEach(ys => {
    const wy = ys * (45 + 25 * wFlap * ys);
    ctx.fillStyle = 'rgba(160,0,0,0.85)';
    ctx.beginPath(); ctx.moveTo(10, ys * 10); ctx.bezierCurveTo(-10, wy - ys * 20, -60, wy + ys * 15, -85, wy * 0.8); ctx.bezierCurveTo(-65, ys * 25, -30, ys * 18, 10, ys * 10); ctx.fill();
  });
  // Head
  const hG = ctx.createRadialGradient(68, -18, 5, 68, -18, 28);
  hG.addColorStop(0, '#cc0000'); hG.addColorStop(0.6, '#8b0000'); hG.addColorStop(1, '#3d0000');
  ctx.fillStyle = '#990000'; ctx.beginPath(); ctx.ellipse(52, -12, 30, 14, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = hG; ctx.beginPath(); ctx.ellipse(68, -18, 28, 18, -0.2, 0, Math.PI * 2); ctx.fill();
  // Eye glow
  ctx.save(); ctx.shadowBlur = 20; ctx.shadowColor = 'rgba(255,100,0,1)';
  ctx.fillStyle = '#ff6600'; ctx.beginPath(); ctx.ellipse(75, -20, 7, 6, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff0'; ctx.beginPath(); ctx.arc(76, -20, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(77, -19, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Fire breath
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let fl = 0; fl < 20; fl++) {
    const fA = (pseudoRand(fl * t * 0.1 + fl) - 0.5) * 0.35;
    const fL = (60 + pseudoRand(fl * 7) * 100) * (0.6 + 0.4 * Math.sin(t * 6 + fl));
    ctx.save(); ctx.rotate(fA);
    const fG = ctx.createLinearGradient(100, 0, 100 + fL, 0);
    fG.addColorStop(0, `rgba(255,255,200,${0.7 - fl * 0.02})`); fG.addColorStop(0.15, 'rgba(255,200,50,0.8)'); fG.addColorStop(0.5, 'rgba(255,80,0,0.5)'); fG.addColorStop(1, 'rgba(255,0,0,0)');
    ctx.fillStyle = fG; ctx.beginPath(); ctx.ellipse(100 + fL * 0.5, 0, fL * 0.5, (10 - fl * 0.3) * Math.abs(Math.sin(t * 4 + fl)), 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore(); ctx.restore();

  // Floating magic particles
  for (let i = 0; i < 80; i++) {
    const ang = t * (0.3 + pseudoRand(i) * 0.5) + i * 0.4;
    const r2 = 30 + pseudoRand(i * 41) * (W / 3);
    const cx = W * 0.5 + Math.cos(ang) * r2, cy = H * 0.5 + Math.sin(ang * 0.7) * r2 * 0.5 - (t * 8 % H);
    const pulse = Math.sin(t * 3 + i * 1.5) * 0.5 + 0.5;
    const ph = 280 + pseudoRand(i * 29) * 80;
    ctx.save(); ctx.shadowBlur = 10; ctx.shadowColor = `hsla(${ph},100%,70%,${pulse})`;
    ctx.fillStyle = `hsla(${ph},100%,75%,${pulse * 0.6})`;
    ctx.beginPath(); ctx.arc(((cx % W) + W) % W, ((cy % H) + H) % H, 2 + pulse * 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// FIRE — volumetric inferno
// ═══════════════════════════════════════════════════════════════════
function drawFire(ctx, W, H, t) {
  ctx.fillStyle = '#030100'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#100500'; ctx.fillRect(0, H * 0.6, W, H);

  const fireBaseY = H * 0.68, fireCX = W * 0.5, fireW = W * 0.55;
  // Environment glow
  for (let g = 0; g < 5; g++) {
    const gG = ctx.createRadialGradient(fireCX, fireBaseY, 0, fireCX, fireBaseY, W * (0.3 + g * 0.15));
    gG.addColorStop(0, `rgba(255,${80 + g * 10},0,${0.12 - g * 0.02})`); gG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = gG; ctx.fillRect(0, 0, W, H); ctx.restore();
  }

  // Fire columns
  for (let col = 0; col < 9; col++) {
    const colX = fireCX - fireW / 2 + (col / 8) * fireW;
    const colStr = 1 - Math.abs(col / 8 - 0.5) * 1.6;
    if (colStr <= 0) continue;
    const colH = H * 0.45 * colStr;
    for (let p = 0; p < 15; p++) {
      const pP = (t * (1.5 + pseudoRand(col * 20 + p) * 1.5) + pseudoRand(col * p + 17)) % 1;
      const py = fireBaseY - pP * colH;
      const px = colX + (fbm(colX * 0.005 + t * 0.5, py * 0.005) - 0.5) * 80 * colStr;
      const pSz = (1 - pP) * 60 * colStr;
      const pAl = pP < 0.3 ? pP / 0.3 : (1 - pP) / 0.7;
      const temp = 1 - pP;
      const r = 255, g = Math.floor(temp > 0.5 ? 255 : temp * 2 * 255), b = Math.floor(temp > 0.8 ? (temp - 0.8) * 5 * 255 : 0);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const fG = ctx.createRadialGradient(px, py, 0, px, py, pSz);
      fG.addColorStop(0, `rgba(${r},${g},${b},${pAl * 0.8})`); fG.addColorStop(0.5, `rgba(255,${Math.floor(g * 0.4)},0,${pAl * 0.4})`); fG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fG; ctx.beginPath(); ctx.arc(px, py, pSz, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // Embers
  for (let e = 0; e < 120; e++) {
    const eP = (t * (0.8 + pseudoRand(e * 41) * 1.2) + pseudoRand(e * 19) * 3) % 3;
    const ex = fireCX + (pseudoRand(e * 67) - 0.5) * fireW + (fbm(e, eP) - 0.5) * 100;
    const ey = fireBaseY - eP * H * 0.5 + Math.sin(eP * 10 + e) * 20;
    if (ey < 0 || ey > H) continue;
    const ea = Math.max(0, 1 - eP / 3);
    ctx.save(); ctx.shadowBlur = 8; ctx.shadowColor = `rgba(255,150,0,${ea})`;
    ctx.fillStyle = `rgba(255,${100 + pseudoRand(e * 13) * 100},0,${ea})`;
    ctx.beginPath(); ctx.arc(ex, ey, (1.5 + pseudoRand(e * 29) * 3) * ea, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// STORM — cinematic thunderstorm
// ═══════════════════════════════════════════════════════════════════
function drawStorm(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.7);
  sky.addColorStop(0, '#040408'); sky.addColorStop(0.3, '#0a0a18'); sky.addColorStop(0.7, '#121228'); sky.addColorStop(1, '#1a1a38');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // Storm clouds
  for (let c = 0; c < 15; c++) {
    const cx = ((pseudoRand(c * 37) * W * 1.8 + t * (6 + c % 4 * 3)) % (W * 1.8)) - W * 0.4;
    const cy = H * (0.05 + pseudoRand(c * 23) * 0.4);
    const cr = 70 + pseudoRand(c) * 120;
    const cG = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
    cG.addColorStop(0, `rgba(15,5,20,${0.5 + pseudoRand(c * 7) * 0.35})`); cG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cG; ctx.fillRect(0, 0, W, H);
  }

  // Lightning flash
  const lP = (t * 3 + 1.5) % 4;
  if (lP < 0.12) { ctx.save(); ctx.globalAlpha = (0.12 - lP) / 0.12 * 0.7; ctx.fillStyle = 'rgba(200,220,255,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

  // Lightning bolts
  for (let lb = 0; lb < 3; lb++) {
    const lbP = (t * 1.5 + lb * 2.1) % 5;
    if (lbP < 0.3) {
      const lAlpha = (0.3 - lbP) / 0.3;
      const lx2 = W * (0.2 + pseudoRand(Math.floor(t * 2) * lb + lb) * 0.6);
      ctx.save(); ctx.strokeStyle = `rgba(180,210,255,${lAlpha * 0.9})`; ctx.lineWidth = 2 + pseudoRand(lb * 7) * 3;
      ctx.shadowBlur = 30 * lAlpha; ctx.shadowColor = 'rgba(180,220,255,0.8)'; ctx.lineCap = 'round';
      let lx0 = lx2, ly0 = H * 0.08;
      ctx.beginPath(); ctx.moveTo(lx0, ly0);
      while (ly0 < H * 0.75) { lx0 += (pseudoRand(lx0 * ly0 * 0.0001 + t) - 0.5) * 60; ly0 += 30 + pseudoRand(ly0 * 0.01) * 40; ctx.lineTo(lx0, ly0); }
      ctx.stroke(); ctx.restore();
    }
  }

  // Heavy rain
  ctx.save();
  for (let i = 0; i < 500; i++) {
    const rx = ((pseudoRand(i * 73) * W + t * 40) % W), ry = ((pseudoRand(i * 29) * H + t * 600) % H);
    const rlen = 10 + pseudoRand(i) * 18;
    ctx.strokeStyle = `rgba(160,180,220,${0.15 + pseudoRand(i * 23) * 0.2})`; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - rlen * 0.15, ry + rlen); ctx.stroke();
  }
  ctx.restore();

  // Flooded ground
  const gY = H * 0.72;
  const gG = ctx.createLinearGradient(0, gY, 0, H);
  gG.addColorStop(0, '#080a18'); gG.addColorStop(0.2, '#050810'); gG.addColorStop(1, '#020305');
  ctx.fillStyle = gG; ctx.fillRect(0, gY, W, H - gY);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.12;
  ctx.scale(1, -1); ctx.drawImage(ctx.canvas, 0, -gY - (H - gY) - gY, W, H - gY); ctx.restore();

  // Splash rings
  for (let i = 0; i < 30; i++) {
    const sp = (t * 5 + pseudoRand(i * 37) * 6) % 2;
    ctx.strokeStyle = `rgba(120,150,200,${Math.max(0, 0.25 - sp * 0.12)})`; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(pseudoRand(i * 53) * W, gY + 10 + pseudoRand(i * 19) * (H - gY - 15), sp * 15, sp * 15 * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
  }
}

// ═══════════════════════════════════════════════════════════════════
// DESERT — blazing dunes
// ═══════════════════════════════════════════════════════════════════
function drawDesert(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.5);
  sky.addColorStop(0, '#0a1a3a'); sky.addColorStop(0.2, '#1a3a7a'); sky.addColorStop(0.5, '#3a6ab0'); sky.addColorStop(0.8, '#70a0c8'); sky.addColorStop(1, '#d0b880');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.5);

  drawSunDisk(ctx, W * 0.75, H * 0.12, H * 0.065, '#fffbe0', '255,200,80', 140);
  drawGodRays(ctx, W, H, W * 0.75, H * 0.12, '255,220,100', 10, W * 0.9, 0.07, t);
  drawLensFlare(ctx, W, H, W * 0.75, H * 0.12, '255,220,100', t);

  // Heat haze
  for (let h = 0; h < 4; h++) {
    const hy = H * (0.48 + h * 0.01);
    const shm = ctx.createLinearGradient(0, hy, 0, hy + 12);
    shm.addColorStop(0, 'rgba(0,0,0,0)'); shm.addColorStop(0.5, `rgba(255,220,150,${0.04 + Math.sin(t * 4 + h) * 0.02})`); shm.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shm; ctx.fillRect(0, hy, W, 12);
  }

  // Dune layers
  for (let layer = 4; layer >= 0; layer--) {
    const yBase = H * (0.5 + layer * 0.08);
    const hue = 32 + layer * 2, sat = 40 + layer * 5, lit = 35 + layer * 6;
    const dG = ctx.createLinearGradient(0, yBase - H * 0.06, 0, H);
    dG.addColorStop(0, `hsl(${hue + 5},${sat}%,${lit + 12}%)`); dG.addColorStop(0.15, `hsl(${hue},${sat}%,${lit}%)`); dG.addColorStop(0.5, `hsl(${hue - 5},${sat - 5}%,${lit - 8}%)`); dG.addColorStop(1, `hsl(${hue - 8},${sat - 8}%,${lit - 15}%)`);
    ctx.fillStyle = dG;
    ctx.beginPath(); ctx.moveTo(-50, H);
    for (let x = -50; x <= W + 50; x += 10) {
      ctx.lineTo(x, yBase - H * 0.06 * Math.pow(Math.sin((x / W + layer * 0.2) * Math.PI), 2) - H * 0.03 * Math.sin((x / W * 2.1 + layer * 0.3) * Math.PI) + fbm(x * 0.005 + layer, layer * 5) * H * 0.015);
    }
    ctx.lineTo(W + 50, H); ctx.lineTo(-50, H); ctx.closePath(); ctx.fill();
    // Shadow side
    ctx.fillStyle = `rgba(30,15,0,${0.12 + layer * 0.04})`;
    ctx.beginPath(); ctx.moveTo(-50, H);
    for (let x = -50; x <= W + 50; x += 10) {
      const ny = yBase - H * 0.06 * Math.pow(Math.sin((x / W + layer * 0.2) * Math.PI), 2) - H * 0.03 * Math.sin((x / W * 2.1 + layer * 0.3) * Math.PI) + fbm(x * 0.005 + layer, layer * 5) * H * 0.015;
      ctx.lineTo(x, ny + (x > W / 2 ? 0 : H * 0.08));
    }
    ctx.lineTo(W + 50, H); ctx.lineTo(-50, H); ctx.closePath(); ctx.fill();
  }
}

// ═══════════════════════════════════════════════════════════════════
// MOUNTAINS — alpine photorealistic
// ═══════════════════════════════════════════════════════════════════
function drawMountains(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.65);
  sky.addColorStop(0, '#0a1628'); sky.addColorStop(0.25, '#0e2240'); sky.addColorStop(0.55, '#1a4a8a'); sky.addColorStop(0.8, '#3a7ab8'); sky.addColorStop(1, '#6aabce');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.65);
  drawPhotoClouds(ctx, W, H, t, 0.04, 4, 4);

  const mLayers = [
    { col: '#080e1a', yB: 0.72, amp: 0.35, snowA: 0.7, fog: 0.0 },
    { col: '#101828', yB: 0.70, amp: 0.38, snowA: 0.5, fog: 0.06 },
    { col: '#1a2035', yB: 0.68, amp: 0.30, snowA: 0.3, fog: 0.12 },
    { col: '#252838', yB: 0.66, amp: 0.22, snowA: 0.15, fog: 0.22 },
    { col: '#353845', yB: 0.65, amp: 0.15, snowA: 0.05, fog: 0.35 },
  ];

  mLayers.forEach(({ col, yB, amp, snowA, fog }, li) => {
    const mBase = H * yB;
    const prof = [];
    for (let x = -20; x <= W + 20; x += 6) { prof.push([x, mBase - H * amp * Math.max(0, fbm(x * 0.0022, li * 10 + 3))]); }
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(-20, H); prof.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(W + 20, H); ctx.closePath(); ctx.fill();
    if (snowA > 0) {
      const snowL = mBase - H * amp * 0.65;
      ctx.save(); ctx.globalAlpha = snowA; ctx.fillStyle = '#eef4ff';
      ctx.beginPath(); prof.forEach(([x, y], i) => { if (y < snowL + 20) { i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } else { ctx.lineTo(x, snowL + 20); } }); ctx.lineTo(W + 20, snowL + 20); ctx.lineTo(-20, snowL + 20); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    if (fog > 0) {
      const fG = ctx.createLinearGradient(0, mBase - H * amp, 0, mBase);
      fG.addColorStop(0, `rgba(100,150,200,${fog})`); fG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fG; ctx.beginPath(); ctx.moveTo(-20, H); prof.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(W + 20, H); ctx.closePath(); ctx.fill();
    }
  });

  // Snow ground
  const gY = H * 0.72;
  const gG = ctx.createLinearGradient(0, gY, 0, H);
  gG.addColorStop(0, '#e8f0f8'); gG.addColorStop(0.2, '#c8ddf0'); gG.addColorStop(0.6, '#8ab0c8'); gG.addColorStop(1, '#3a5870');
  ctx.fillStyle = gG; ctx.fillRect(0, gY, W, H - gY);

  // Pine trees
  for (let i = 0; i < 55; i++) {
    const tx = pseudoRand(i * 43) * W, th = H * (0.07 + pseudoRand(i * 31) * 0.1), tw = th * 0.4;
    const ty = gY - th + pseudoRand(i * 17) * H * 0.05;
    ctx.fillStyle = `hsl(210,30%,${5 + pseudoRand(i * 23) * 10}%)`;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - tw, ty + th); ctx.lineTo(tx + tw, ty + th); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(220,240,255,0.12)';
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - tw * 0.6, ty + th * 0.3); ctx.lineTo(tx + tw * 0.6, ty + th * 0.3); ctx.closePath(); ctx.fill();
  }

  // Snowfall
  for (let sn = 0; sn < 120; sn++) {
    const sx = ((pseudoRand(sn * 67) * W + t * 8 + Math.sin(t * 0.5 + sn) * 20) % W);
    const sy = ((pseudoRand(sn * 37) * H + t * 30) % H);
    ctx.fillStyle = `rgba(220,235,255,${0.3 + pseudoRand(sn * 19) * 0.5})`;
    ctx.beginPath(); ctx.arc(sx, sy, 1 + pseudoRand(sn) * 3, 0, Math.PI * 2); ctx.fill();
  }
}

// ═══════════════════════════════════════════════════════════════════
// HORROR — blood moon cemetery
// ═══════════════════════════════════════════════════════════════════
function drawHorror(ctx, W, H, t) {
  ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, W, H);
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.65);
  sky.addColorStop(0, '#050005'); sky.addColorStop(0.4, '#0d0008'); sky.addColorStop(0.8, '#150a00'); sky.addColorStop(1, '#200500');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.65);

  // Blood moon
  const mG = ctx.createRadialGradient(W * 0.78 - 20, H * 0.18 - 20, 3, W * 0.78, H * 0.18, 55);
  mG.addColorStop(0, '#cc3300'); mG.addColorStop(0.5, '#990000'); mG.addColorStop(1, 'rgba(50,0,0,0)');
  ctx.save(); ctx.shadowBlur = 60; ctx.shadowColor = 'rgba(200,30,0,0.5)';
  ctx.fillStyle = mG; ctx.beginPath(); ctx.arc(W * 0.78, H * 0.18, 55, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Dark clouds
  for (let c = 0; c < 15; c++) {
    const cx = ((pseudoRand(c * 37) * W * 1.8 + t * (6 + c % 4 * 3)) % (W * 1.8)) - W * 0.4;
    const cy = H * (0.05 + pseudoRand(c * 23) * 0.4);
    const cG = ctx.createRadialGradient(cx, cy, 0, cx, cy, 70 + pseudoRand(c) * 120);
    cG.addColorStop(0, `rgba(15,5,20,${0.5 + pseudoRand(c * 7) * 0.35})`); cG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cG; ctx.fillRect(0, 0, W, H);
  }

  // Cemetery ground
  const gY = H * 0.6;
  const gG = ctx.createLinearGradient(0, gY, 0, H);
  gG.addColorStop(0, '#050302'); gG.addColorStop(0.4, '#030201'); gG.addColorStop(1, '#010100');
  ctx.fillStyle = gG; ctx.fillRect(0, gY, W, H - gY);

  // Tombstones
  for (let i = 0; i < 12; i++) {
    const tx = (i / 12) * W + pseudoRand(i * 61) * 80;
    const th = H * (0.06 + pseudoRand(i * 31) * 0.06), tw = H * 0.025 + pseudoRand(i * 19) * H * 0.02;
    const ty = gY - th + pseudoRand(i * 13) * H * 0.03;
    const tG = ctx.createLinearGradient(tx, ty, tx + tw, ty);
    tG.addColorStop(0, 'rgba(25,20,30,0.9)'); tG.addColorStop(0.5, 'rgba(35,30,40,0.85)'); tG.addColorStop(1, 'rgba(15,12,18,0.9)');
    ctx.fillStyle = tG; ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, [tw * 0.5, tw * 0.5, 0, 0]); ctx.fill();
    ctx.fillStyle = 'rgba(10,25,5,0.5)'; ctx.fillRect(tx, ty + th * 0.7, tw, th * 0.3);
  }

  // Dead bare trees
  for (let i = 0; i < 6; i++) {
    const tx = W * [0.05, 0.18, 0.4, 0.62, 0.78, 0.92][i];
    const th = H * (0.25 + pseudoRand(i * 31) * 0.15);
    const sway = 5 * Math.sin(t * 0.8 + i * 1.5);
    ctx.save(); ctx.strokeStyle = 'rgba(20,12,8,0.95)'; ctx.lineWidth = 6 - i * 0.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tx, gY); ctx.lineTo(tx + sway, gY - th); ctx.stroke();
    ctx.lineWidth = 2;
    [[0.25, -30], [0.5, 25], [0.7, -20], [0.85, 15]].forEach(([yF, bL]) => {
      const bY = gY - th * yF, bX = tx + sway * yF;
      ctx.beginPath(); ctx.moveTo(bX, bY); ctx.lineTo(bX + bL + 3 * Math.sin(t + i), bY - 18 + pseudoRand(i * yF) * 10); ctx.stroke();
    });
    ctx.restore();
  }

  // Fog
  for (let f = 0; f < 10; f++) {
    const fx = ((pseudoRand(f * 73) * W + t * 5) % W);
    const fy = gY + pseudoRand(f * 29) * H * 0.1;
    const fG = ctx.createLinearGradient(fx, fy, fx, fy - H * (0.1 + pseudoRand(f * 13) * 0.15));
    fG.addColorStop(0, `rgba(30,20,30,${0.2 + pseudoRand(f) * 0.15})`); fG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fG; ctx.beginPath(); ctx.ellipse(fx, fy, 40 + pseudoRand(f * 37) * 60, H * 0.08, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Will-o-wisps
  for (let i = 0; i < 8; i++) {
    const wx = W * pseudoRand(i * 67) + 20 * Math.sin(t * 0.7 + i);
    const wy = gY * 0.8 + pseudoRand(i * 41) * H * 0.3 + 8 * Math.sin(t * 1.1 + i * 1.3);
    const wp = Math.sin(t * 2 + i * 2.1) * 0.5 + 0.5;
    ctx.save(); ctx.shadowBlur = 25; ctx.shadowColor = `rgba(0,200,100,${wp * 0.8})`;
    ctx.fillStyle = `rgba(0,220,100,${wp * 0.5})`;
    ctx.beginPath(); ctx.arc(wx, wy, 4 + wp * 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// MODERN CITY — daytime glass skyscrapers
// ═══════════════════════════════════════════════════════════════════
function drawModernCity(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.55);
  sky.addColorStop(0, '#0d1f3a'); sky.addColorStop(0.3, '#1a3a6a'); sky.addColorStop(0.65, '#3a6fa8'); sky.addColorStop(1, '#7ab5d8');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.55);
  drawSunDisk(ctx, W * 0.82, H * 0.08, H * 0.038, '#fff5d0', '255,220,100', 60);
  drawGodRays(ctx, W, H, W * 0.82, H * 0.08, '255,230,120', 8, W * 0.6, 0.03, t);
  drawPhotoClouds(ctx, W, H, t, 0.03, 6, 5);

  // Buildings
  for (let i = 0; i < 25; i++) {
    const bx = (i / 25) * (W + 60) - 30, bw = 35 + pseudoRand(i * 17) * 65, bh = H * (0.22 + pseudoRand(i * 7) * 0.38);
    const by = H * 0.55 - bh, hue = pseudoRand(i) > 0.5 ? 210 : 215, tint = pseudoRand(i * 41) > 0.6;
    const sG = ctx.createLinearGradient(bx, by, bx, by + bh);
    sG.addColorStop(0, `hsl(${hue - 5},35%,${tint ? 50 : 42}%)`); sG.addColorStop(0.3, `hsl(${hue},30%,${tint ? 40 : 35}%)`); sG.addColorStop(0.8, `hsl(${hue + 5},28%,${tint ? 30 : 25}%)`); sG.addColorStop(1, `hsl(${hue},25%,${tint ? 22 : 18}%)`);
    ctx.fillStyle = sG; ctx.fillRect(bx, by, bw, bh + 3);
    // Window grid
    for (let wy = 6; wy < bh - 6; wy += 17) {
      for (let wx = 5; wx < bw - 5; wx += 14) {
        const wAl = 0.3 + pseudoRand(i * wy * wx * 0.01 + 13) * 0.5;
        ctx.fillStyle = pseudoRand(i * wx + wy * 0.1 + 7) > 0.5 ? `hsla(${hue},60%,78%,${wAl * 0.4})` : `hsla(${hue + 180},30%,20%,${wAl * 0.3})`;
        ctx.fillRect(bx + wx, by + wy, 8, 11);
        ctx.fillStyle = `rgba(180,220,255,${0.07 + pseudoRand(i * wy) * 0.05})`;
        ctx.fillRect(bx + wx, by + wy, 8, 2);
      }
    }
  }

  // Street
  const sY = H * 0.55;
  const stG = ctx.createLinearGradient(0, sY, 0, H);
  stG.addColorStop(0, '#1a1a1a'); stG.addColorStop(0.3, '#131313'); stG.addColorStop(1, '#0a0a0a');
  ctx.fillStyle = stG; ctx.fillRect(0, sY, W, H - sY);
  ctx.strokeStyle = 'rgba(255,255,200,0.6)'; ctx.lineWidth = 3; ctx.setLineDash([30, 20]);
  for (let l = 1; l < 3; l++) { ctx.beginPath(); ctx.moveTo(W * l / 3, sY); ctx.lineTo(W * l / 3, H); ctx.stroke(); }
  ctx.setLineDash([]);

  // Cars
  for (let c = 0; c < 5; c++) {
    const cx = ((c * 200 + t * (80 + c * 20)) % (W + 200)) - 100;
    const cy = sY + 25 + pseudoRand(c * 37) * 25;
    const cH = [0, 210, 0, 45, 200][c % 5];
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = `hsl(${cH},70%,45%)`; ctx.beginPath(); ctx.roundRect(-30, -10, 60, 18, [5, 5, 2, 2]); ctx.fill();
    ctx.fillStyle = `hsl(${cH},60%,38%)`; ctx.beginPath(); ctx.roundRect(-18, -20, 36, 12, 4); ctx.fill();
    ctx.fillStyle = 'rgba(150,200,255,0.6)'; ctx.beginPath(); ctx.roundRect(-14, -19, 16, 10, 2); ctx.fill();
    ctx.fillStyle = '#111';
    [-20, 18].forEach(wx => { ctx.beginPath(); ctx.arc(wx, 8, 8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#444'; ctx.beginPath(); ctx.arc(wx, 8, 4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#111'; });
    ctx.shadowBlur = 20; ctx.shadowColor = 'rgba(255,250,200,0.8)'; ctx.fillStyle = 'rgba(255,250,200,0.9)'; ctx.fillRect(27, -5, 4, 5);
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// SCI-FI — futuristic space station
// ═══════════════════════════════════════════════════════════════════
function drawSciFi(ctx, W, H, t) {
  ctx.fillStyle = '#030508'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(180,200,255,${0.1 + pseudoRand(i) * 0.4})`; ctx.fillRect(pseudoRand(i * 41) * W, pseudoRand(i * 19) * H, 1, 1); }

  // Station floor
  ctx.fillStyle = '#0a0d14'; ctx.fillRect(0, H * 0.55, W, H);
  ctx.strokeStyle = 'rgba(50,100,150,0.3)'; ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, H * 0.55); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = H * 0.55; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.save(); ctx.shadowBlur = 20; ctx.shadowColor = 'rgba(0,150,255,0.5)';
  ctx.strokeStyle = 'rgba(0,180,255,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, H * 0.56); ctx.lineTo(W, H * 0.56); ctx.stroke();
  ctx.restore();

  // Wall panels
  ctx.fillStyle = '#0c1018'; ctx.fillRect(0, 0, W, H * 0.55);
  for (let p = 0; p < 8; p++) {
    ctx.fillStyle = `rgba(20,30,50,${0.5 + pseudoRand(p * 7) * 0.3})`; ctx.fillRect(p / 8 * W + 2, 0, W / 8 - 4, H * 0.55);
    ctx.save(); ctx.shadowBlur = 8; ctx.shadowColor = 'rgba(0,150,255,0.4)';
    ctx.strokeStyle = 'rgba(0,120,200,0.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo((p + 1) / 8 * W, 0); ctx.lineTo((p + 1) / 8 * W, H * 0.55); ctx.stroke(); ctx.restore();
  }

  // Holographic displays
  for (let h = 0; h < 3; h++) {
    const hx = W * (0.2 + h * 0.3), hy = H * (0.1 + pseudoRand(h * 13) * 0.2);
    const hw = 100 + pseudoRand(h * 7) * 60, hh = 60 + pseudoRand(h * 11) * 40;
    ctx.save(); ctx.shadowBlur = 20; ctx.shadowColor = 'rgba(0,200,255,0.5)';
    ctx.strokeStyle = 'rgba(0,220,255,0.6)'; ctx.lineWidth = 1.5;
    ctx.strokeRect(hx - hw / 2, hy, hw, hh);
    const scanY = ((t * 40) % hh);
    ctx.strokeStyle = 'rgba(0,255,200,0.4)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(hx - hw / 2, hy + scanY); ctx.lineTo(hx + hw / 2, hy + scanY); ctx.stroke();
    ctx.fillStyle = 'rgba(0,200,255,0.15)'; ctx.fillRect(hx - hw / 2, hy, hw, hh);
    ctx.restore();
  }

  // Androids
  for (let r = 0; r < 3; r++) {
    const rx = ((pseudoRand(r * 37) * W + t * (40 + r * 15)) % W);
    ctx.save(); ctx.translate(rx, H * 0.55);
    ctx.fillStyle = '#2a3545'; ctx.fillRect(-12, -40, 24, 30);
    ctx.save(); ctx.shadowBlur = 10; ctx.shadowColor = 'rgba(0,200,255,0.8)'; ctx.fillStyle = 'rgba(0,200,255,0.8)'; ctx.fillRect(-6, -35, 12, 6); ctx.restore();
    ctx.fillStyle = '#1e2835'; ctx.fillRect(-10, -55, 20, 16);
    ctx.save(); ctx.shadowBlur = 8; ctx.shadowColor = 'rgba(0,200,255,0.9)'; ctx.fillStyle = 'rgba(0,210,255,0.7)'; ctx.fillRect(-8, -52, 16, 8); ctx.restore();
    const ls = Math.sin(t * 4 + r) * 0.3;
    ctx.fillStyle = '#2a3545';
    ctx.save(); ctx.rotate(ls); ctx.fillRect(-10, -10, 9, 28); ctx.restore();
    ctx.save(); ctx.rotate(-ls); ctx.fillRect(1, -10, 9, 28); ctx.restore();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// SNOW — serene snowfall
// ═══════════════════════════════════════════════════════════════════
function drawSnow(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.5);
  sky.addColorStop(0, '#8090a0'); sky.addColorStop(0.4, '#a0b0c0'); sky.addColorStop(1, '#c8d8e8');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.5);
  for (let i = 0; i < 8; i++) {
    const cx = ((pseudoRand(i * 29) * W * 1.5 + t * 6) % (W * 1.5)) - W * 0.25;
    const cy = H * (0.08 + pseudoRand(i * 11) * 0.3);
    const sc = 1 + pseudoRand(i) * 1.2;
    [[0,0,60],[65,15,45],[-60,18,40],[25,-22,36],[90,10,30]].forEach(([dx, dy, r]) => drawCloudPuff(ctx, cx + dx * sc, cy + dy * sc, r * sc, 0.5 + pseudoRand(i + r) * 0.25));
  }

  // Snow ground
  const gG = ctx.createLinearGradient(0, H * 0.5, 0, H);
  gG.addColorStop(0, '#e8f0f8'); gG.addColorStop(0.2, '#d8e8f4'); gG.addColorStop(0.6, '#c0d4e8'); gG.addColorStop(1, '#a0b8d0');
  ctx.fillStyle = gG; ctx.fillRect(0, H * 0.5, W, H);

  // Snow surface drift
  ctx.fillStyle = '#eef5ff';
  ctx.beginPath(); ctx.moveTo(0, H * 0.5);
  for (let x = 0; x <= W; x += 8) { ctx.lineTo(x, H * 0.5 - fbm(x * 0.006, 0) * H * 0.04); }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // Snow trees
  for (let i = 0; i < 18; i++) {
    const tx = (i / 18) * W + pseudoRand(i * 43) * (W / 18 * 0.5);
    const th = H * (0.2 + pseudoRand(i * 31) * 0.18), tw = th * 0.4;
    const ty = H * 0.5 - th + pseudoRand(i * 13) * H * 0.05;
    for (let l = 0; l < 5; l++) {
      const lY = ty + th * (l / 5), lW = tw * (1 - l / 5) * (0.8 + pseudoRand(i * l + 3) * 0.2);
      ctx.fillStyle = `hsl(210,25%,${18 - l * 2}%)`; ctx.beginPath(); ctx.moveTo(tx, lY); ctx.lineTo(tx - lW, lY + th / 5); ctx.lineTo(tx + lW, lY + th / 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = `rgba(235,245,255,${0.7 + pseudoRand(i * l) * 0.25})`; ctx.beginPath(); ctx.ellipse(tx, lY + 4, lW * 0.85, 6, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#1a2030'; ctx.fillRect(tx - 4, ty + th * 0.8, 8, th * 0.2);
  }

  // Snowflakes
  for (let sn = 0; sn < 250; sn++) {
    const sx = ((pseudoRand(sn * 67) * W + t * 5 + 20 * Math.sin(t * 0.5 + sn * 0.1)) % W);
    const sy = ((pseudoRand(sn * 37) * H + t * (20 + pseudoRand(sn * 23) * 30)) % H);
    ctx.fillStyle = `rgba(235,248,255,${0.35 + pseudoRand(sn * 19) * 0.55})`;
    ctx.beginPath(); ctx.arc(sx, sy, 1 + pseudoRand(sn) * 3.5, 0, Math.PI * 2); ctx.fill();
  }
}

// ═══════════════════════════════════════════════════════════════════
// AURORA — northern lights
// ═══════════════════════════════════════════════════════════════════
function drawAurora(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.75);
  sky.addColorStop(0, '#000508'); sky.addColorStop(0.4, '#010a10'); sky.addColorStop(0.8, '#051520'); sky.addColorStop(1, '#0a2030');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 500; i++) {
    ctx.fillStyle = `rgba(200,220,255,${0.3 + pseudoRand(i) * 0.65})`;
    ctx.fillRect(pseudoRand(i * 41) * W, pseudoRand(i * 23) * H * 0.75, pseudoRand(i * 17) > 0.85 ? 2 : 1, 1);
  }

  // Aurora bands
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const aC = [{ h: 160 }, { h: 180 }, { h: 140 }, { h: 280 }, { h: 200 }];
  for (let band = 0; band < 6; band++) {
    const col = aC[band % aC.length];
    const bP = t * (0.08 + band * 0.02);
    const bY = H * (0.08 + band * 0.07);
    for (let c2 = 0; c2 < 5; c2++) {
      const cx = W * (0.1 + c2 * 0.22) + 60 * Math.sin(bP + c2 * 1.3);
      const cr2 = W * (0.15 + pseudoRand(band * 10 + c2) * 0.15);
      const ch = H * (0.12 + band * 0.04) * (0.6 + 0.4 * Math.sin(bP * 1.5 + c2 * 0.8));
      const ca = 0.08 + 0.12 * Math.abs(Math.sin(bP * 2 + c2 * 1.1));
      const aG = ctx.createLinearGradient(cx, bY, cx, bY + ch);
      aG.addColorStop(0, 'rgba(0,0,0,0)'); aG.addColorStop(0.15, `hsla(${col.h},100%,60%,${ca * 0.8})`); aG.addColorStop(0.5, `hsla(${col.h + 15},100%,60%,${ca})`); aG.addColorStop(0.85, `hsla(${col.h - 10},100%,50%,${ca * 0.6})`); aG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aG;
      ctx.beginPath(); ctx.moveTo(cx - cr2, bY);
      for (let ay = 0; ay <= ch; ay += 5) { ctx.lineTo(cx - cr2 + 20 * Math.sin(ay * 0.04 + bP * 2.5 + c2), bY + ay); }
      for (let ay = ch; ay >= 0; ay -= 5) { ctx.lineTo(cx + cr2 + 20 * Math.sin(ay * 0.04 + bP * 2.5 + c2 + 0.5), bY + ay); }
      ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();

  // Ice ground with reflection
  const gY = H * 0.75;
  const gG = ctx.createLinearGradient(0, gY, 0, H);
  gG.addColorStop(0, '#0a1820'); gG.addColorStop(0.3, '#060e14'); gG.addColorStop(1, '#02060a');
  ctx.fillStyle = gG; ctx.fillRect(0, gY, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.18;
  ctx.scale(1, -1); ctx.drawImage(ctx.canvas, 0, -gY * 2, W, H); ctx.restore();
}

// ═══════════════════════════════════════════════════════════════════
// DEEP SEA — bioluminescent abyss
// ═══════════════════════════════════════════════════════════════════
function drawDeepSea(ctx, W, H, t) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#000508'); bg.addColorStop(0.3, '#000a10'); bg.addColorStop(0.7, '#000208'); bg.addColorStop(1, '#000000');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Bioluminescent particles
  for (let i = 0; i < 200; i++) {
    const px = pseudoRand(i * 79) * W;
    const py = ((pseudoRand(i * 31) * H - t * (8 + pseudoRand(i) * 15)) % H + H) % H;
    const pulse = Math.sin(t * (1.5 + pseudoRand(i) * 2) + i * 2.1) * 0.5 + 0.5;
    const ph = 160 + pseudoRand(i * 47) * 100;
    ctx.save(); ctx.shadowBlur = 15; ctx.shadowColor = `hsla(${ph},100%,70%,${pulse})`;
    ctx.fillStyle = `hsla(${ph},100%,75%,${pulse * 0.7})`;
    ctx.beginPath(); ctx.arc(px, py, 1.5 + pulse * 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Seabed
  const sbY = H * 0.75;
  ctx.fillStyle = '#010208'; ctx.fillRect(0, sbY, W, H - sbY);
  ctx.fillStyle = '#000306';
  ctx.beginPath(); ctx.moveTo(-10, H);
  for (let x = -10; x <= W + 10; x += 12) { ctx.lineTo(x, sbY + fbm(x * 0.006, 0) * H * 0.08); }
  ctx.lineTo(W + 10, H); ctx.closePath(); ctx.fill();

  // Sea anemones
  for (let a = 0; a < 12; a++) {
    const ax = pseudoRand(a * 67) * W, ay = sbY + pseudoRand(a * 41) * H * 0.05;
    const aH = 160 + pseudoRand(a * 29) * 120;
    for (let k = 0; k < 8; k++) {
      const ang = (k / 8) * Math.PI * 2;
      const sw = 15 * Math.sin(t * 1.2 + a * 0.8 + k * 0.5);
      ctx.save(); ctx.shadowBlur = 10; ctx.shadowColor = `hsla(${aH},100%,60%,0.7)`;
      ctx.strokeStyle = `hsla(${aH},100%,65%,0.7)`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + Math.cos(ang + sw * 0.05) * 15, ay - 15, ax + Math.cos(ang) * 20 + sw, ay - 30); ctx.stroke();
      ctx.fillStyle = `hsla(${aH},100%,70%,0.8)`; ctx.beginPath(); ctx.arc(ax + Math.cos(ang) * 20 + sw, ay - 30, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // Anglerfish
  const afX = W * 0.7, afY = H * 0.5 + 20 * Math.sin(t * 0.4);
  ctx.fillStyle = 'rgba(2,4,10,0.95)'; ctx.beginPath(); ctx.ellipse(afX, afY, 55, 35, 0.2, 0, Math.PI * 2); ctx.fill();
  const lrX = afX + 10 + 20 * Math.sin(t * 1.3), lrY = afY - 60 + 15 * Math.cos(t * 1.1);
  ctx.strokeStyle = 'rgba(10,20,30,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(afX, afY - 30); ctx.quadraticCurveTo(afX + 5, afY - 50, lrX, lrY); ctx.stroke();
  ctx.save(); ctx.shadowBlur = 30; ctx.shadowColor = 'rgba(0,255,150,0.9)';
  ctx.fillStyle = 'rgba(0,255,150,0.9)'; ctx.beginPath(); ctx.arc(lrX, lrY, 6 + 3 * Math.sin(t * 3), 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ═══════════════════════════════════════════════════════════════════
// RACING — Formula 1
// ═══════════════════════════════════════════════════════════════════
function drawRacing(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.4);
  sky.addColorStop(0, '#0d1020'); sky.addColorStop(0.4, '#1a2040'); sky.addColorStop(1, '#2a3560');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.4);
  drawPhotoClouds(ctx, W, H, t, 0.02, 8, 4);

  const tG = ctx.createLinearGradient(0, H * 0.4, 0, H);
  tG.addColorStop(0, '#1a1a1a'); tG.addColorStop(0.4, '#151515'); tG.addColorStop(1, '#0a0a0a');
  ctx.fillStyle = tG; ctx.fillRect(0, H * 0.4, W, H);

  const vanX = W * 0.5, vanY = H * 0.4;
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(vanX - 200, vanY); ctx.lineTo(0, H); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(vanX + 200, vanY); ctx.lineTo(W, H); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,200,0.7)'; ctx.lineWidth = 4; ctx.setLineDash([25, 20]);
  ctx.beginPath(); ctx.moveTo(vanX, vanY); ctx.lineTo(W * 0.5, H); ctx.stroke();
  ctx.setLineDash([]);

  // Kerbs
  for (let ky = vanY; ky < H; ky += 30) {
    const prog = (ky - vanY) / (H - vanY);
    const lx = vanX - 200 * prog, rx = vanX + 200 * prog, kw = 20 * prog;
    ctx.fillStyle = Math.floor((ky - vanY) / 15) % 2 === 0 ? '#cc0000' : '#ffffff';
    ctx.fillRect(lx, ky, kw, 15); ctx.fillRect(rx - kw, ky, kw, 15);
  }

  // Stands
  ctx.fillStyle = '#101830';
  ctx.fillRect(0, 0, W * 0.25, H * 0.42); ctx.fillRect(W * 0.75, 0, W * 0.25, H * 0.42);
  for (let row = 0; row < 8; row++) for (let col = 0; col < 20; col++) {
    if (pseudoRand(row * 100 + col) > 0.15) {
      ctx.fillStyle = `hsla(${pseudoRand(row * col + 13) * 360},70%,50%,0.8)`;
      ctx.fillRect(col * 12, row * 16 + 4, 10, 13); ctx.fillRect(W - 12 - col * 12, row * 16 + 4, 10, 13);
    }
  }

  // F1 car
  ctx.save(); ctx.translate(W * 0.48, H * 0.65);
  for (let tr = 1; tr < 20; tr++) { ctx.fillStyle = `rgba(200,10,10,${(1 - tr / 20) * 0.12})`; ctx.fillRect(-60 - tr * 12, -12, 12, 24); }
  const cbG = ctx.createLinearGradient(-60, -12, 60, -12);
  cbG.addColorStop(0, '#1a0070'); cbG.addColorStop(0.5, '#2200a0'); cbG.addColorStop(1, '#1a0080');
  ctx.fillStyle = cbG; ctx.beginPath(); ctx.roundRect(-60, -10, 120, 18, [3, 8, 3, 3]); ctx.fill();
  ctx.fillStyle = '#cc0000'; ctx.fillRect(-55, 5, 90, 8); ctx.fillRect(-55, -12, 90, 6);
  ctx.fillStyle = '#0a0050'; ctx.beginPath(); ctx.roundRect(-15, -16, 30, 10, 4); ctx.fill();
  ctx.fillStyle = 'rgba(100,180,255,0.6)'; ctx.beginPath(); ctx.roundRect(-12, -15, 24, 7, 3); ctx.fill();
  ctx.fillStyle = '#1a0070'; ctx.beginPath(); ctx.roundRect(55, 5, 40, 5, 1); ctx.fill(); ctx.fillRect(65, 7, 3, 12); ctx.fillRect(75, 7, 3, 12);
  ctx.fillRect(-85, -22, 50, 5); ctx.fillRect(-82, -18, 3, 8); ctx.fillRect(-52, -18, 3, 8);
  ctx.fillStyle = '#111';
  [[-40, 12], [38, 12]].forEach(([wx, wy]) => {
    ctx.beginPath(); ctx.arc(wx, wy, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#333'; ctx.beginPath(); ctx.arc(wx, wy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';
  });
  ctx.save(); ctx.shadowBlur = 15; ctx.shadowColor = 'rgba(0,200,255,0.8)';
  ctx.strokeStyle = 'rgba(0,200,255,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-85, -22); ctx.lineTo(-35, -22); ctx.stroke(); ctx.restore();
  ctx.restore();
}

// ═══════════════════════════════════════════════════════════════════
// ROMANTIC — Paris evening
// ═══════════════════════════════════════════════════════════════════
function drawRomantic(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.65);
  sky.addColorStop(0, '#1a0830'); sky.addColorStop(0.2, '#3a1050'); sky.addColorStop(0.45, '#8a2040'); sky.addColorStop(0.65, '#d04020'); sky.addColorStop(0.8, '#e87820'); sky.addColorStop(1, '#f0c060');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.65);

  drawSunDisk(ctx, W * 0.5, H * 0.66, H * 0.04, '#fffbe0', '255,160,30', 100);
  drawGodRays(ctx, W, H, W * 0.5, H * 0.66, '255,200,80', 12, W * 0.8, 0.06, t);

  // Eiffel tower
  const etX = W * 0.55, etBY = H * 0.68, etH = H * 0.45, etW = H * 0.12;
  ctx.fillStyle = 'rgba(8,5,15,0.95)';
  ctx.beginPath(); ctx.moveTo(etX - etW / 2, etBY); ctx.lineTo(etX - etW * 0.12, etBY - etH * 0.4); ctx.lineTo(etX + etW * 0.12, etBY - etH * 0.4); ctx.lineTo(etX + etW / 2, etBY); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(etX - etW * 0.14, etBY - etH * 0.38); ctx.lineTo(etX - etW * 0.05, etBY - etH * 0.7); ctx.lineTo(etX + etW * 0.05, etBY - etH * 0.7); ctx.lineTo(etX + etW * 0.14, etBY - etH * 0.38); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(etX - etW * 0.04, etBY - etH * 0.68); ctx.lineTo(etX, etBY - etH); ctx.lineTo(etX + etW * 0.04, etBY - etH * 0.68); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(8,5,15,0.95)'; ctx.lineWidth = etW * 0.25;
  ctx.beginPath(); ctx.moveTo(etX - etW * 0.4, etBY - etH * 0.25); ctx.lineTo(etX + etW * 0.4, etBY - etH * 0.25); ctx.stroke();
  // Light show
  for (let el = 0; el < 20; el++) {
    const eP = (t * 3 + el * 0.4) % (Math.PI * 2);
    if (Math.sin(eP) > 0.7) {
      ctx.save(); ctx.shadowBlur = 8; ctx.shadowColor = 'rgba(255,220,100,0.8)';
      ctx.fillStyle = `rgba(255,220,100,${Math.sin(eP) * 0.6})`;
      ctx.beginPath(); ctx.arc(etX + (pseudoRand(el * 31) - 0.5) * etW * (1 - el / 20), etBY - etH * (el / 20) * 0.9, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // Ground & river
  ctx.fillStyle = '#0a0508'; ctx.fillRect(0, H * 0.65, W, H - H * 0.65);
  const rG = ctx.createLinearGradient(0, H * 0.75, 0, H * 0.75 + 60);
  rG.addColorStop(0, 'rgba(180,80,20,0.4)'); rG.addColorStop(0.4, 'rgba(100,30,60,0.3)'); rG.addColorStop(1, 'rgba(0,0,0,0.8)');
  ctx.fillStyle = rG; ctx.fillRect(0, H * 0.75, W, 60);

  // City lights
  for (let l = 0; l < 40; l++) {
    const lx = (l / 40) * W, ly = H * 0.65 + pseudoRand(l * 37) * H * 0.08;
    const lH = pseudoRand(l * 17) > 0.7 ? 40 : (pseudoRand(l * 23) > 0.5 ? 280 : 200);
    const lB = 0.4 + pseudoRand(l * 31) * 0.5;
    ctx.save(); ctx.shadowBlur = 12; ctx.shadowColor = `hsla(${lH},80%,60%,${lB})`;
    ctx.fillStyle = `hsla(${lH},80%,65%,${lB})`; ctx.beginPath(); ctx.arc(lx, ly, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Rose petals
  for (let p = 0; p < 25; p++) {
    const px = ((pseudoRand(p * 73) * W + t * 15 + 20 * Math.sin(t * 0.5 + p)) % W);
    const py = ((pseudoRand(p * 41) * H * 0.7 + t * 12) % (H * 0.7));
    ctx.save(); ctx.translate(px, py); ctx.rotate(t * 0.5 + p);
    ctx.fillStyle = `rgba(200,20,40,${0.4 + pseudoRand(p * 19) * 0.4})`;
    ctx.beginPath(); ctx.ellipse(0, 0, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// WAR — cinematic battlefield
// ═══════════════════════════════════════════════════════════════════
function drawWar(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
  sky.addColorStop(0, '#060804'); sky.addColorStop(0.3, '#0e1206'); sky.addColorStop(0.7, '#1a1808'); sky.addColorStop(1, '#241c08');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // Explosion flashes
  for (let e = 0; e < 4; e++) {
    const eP = (t * (0.4 + e * 0.2) + e * 2) % 5;
    if (eP < 0.5) {
      const eX = W * (0.1 + pseudoRand(Math.floor(t * 2) * e + e) * 0.8);
      const eA = (0.5 - eP) / 0.5;
      const eG = ctx.createRadialGradient(eX, H * 0.4, 0, eX, H * 0.4, W * 0.3);
      eG.addColorStop(0, `rgba(255,200,50,${eA * 0.5})`); eG.addColorStop(0.3, `rgba(255,80,0,${eA * 0.3})`); eG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = eG; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
  }

  // Smoke
  for (let s = 0; s < 12; s++) {
    const sx = pseudoRand(s * 73) * W;
    for (let sp = 0; sp < 8; sp++) {
      const sP = (t * 0.3 + pseudoRand(s * sp + 7) * 5) % 5;
      const ssy = H * 0.6 - sP * H * 0.5, ssr = 20 + sP * 40, ssa = Math.max(0, 0.18 - sP * 0.04);
      const sG = ctx.createRadialGradient(sx + (pseudoRand(s * sp) - 0.5) * 30, ssy, 0, sx, ssy, ssr);
      sG.addColorStop(0, `rgba(50,45,35,${ssa})`); sG.addColorStop(0.5, `rgba(30,25,20,${ssa * 0.6})`); sG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sG; ctx.fillRect(0, 0, W, H);
    }
  }

  // Ground
  const gY = H * 0.6;
  const gG = ctx.createLinearGradient(0, gY, 0, H);
  gG.addColorStop(0, '#1a1508'); gG.addColorStop(0.3, '#100e05'); gG.addColorStop(1, '#060503');
  ctx.fillStyle = gG; ctx.fillRect(0, gY, W, H);

  // Barbed wire
  ctx.strokeStyle = 'rgba(40,35,20,0.8)'; ctx.lineWidth = 1.5;
  for (let bw = 0; bw < W; bw += 20) {
    ctx.beginPath(); ctx.arc(bw, gY + 15, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bw, gY + 15); ctx.lineTo(bw + 20, gY + 15); ctx.stroke();
  }

  // Tracers
  for (let tr = 0; tr < 15; tr++) {
    const trP = (t * (3 + pseudoRand(tr * 41) * 4) + pseudoRand(tr * 29) * 7) % 7;
    if (trP < 1) {
      const trSX = pseudoRand(tr * 53) * W * 0.4, trSY = gY + pseudoRand(tr * 37) * H * 0.1;
      const trAng = -0.3 + pseudoRand(tr * 67) * 0.6;
      const trLen = 40 + pseudoRand(tr * 13) * 80;
      const trA = (1 - trP) * 0.9;
      ctx.save(); ctx.shadowBlur = 10; ctx.shadowColor = `rgba(255,220,100,${trA})`;
      ctx.strokeStyle = `rgba(255,230,150,${trA})`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(trSX + trP * trLen * Math.cos(trAng), trSY - trP * trLen * Math.sin(trAng)); ctx.lineTo(trSX + (trP + 0.15) * trLen * Math.cos(trAng), trSY - (trP + 0.15) * trLen * Math.sin(trAng)); ctx.stroke();
      ctx.restore();
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// CARTOON CLASSIC — Tom and Jerry style 2D
// ═══════════════════════════════════════════════════════════════════
function drawCartoonClassic(ctx, W, H, t) {
  // Bright cartoon bg
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#87d0f0'); bg.addColorStop(0.55, '#a8e6a8'); bg.addColorStop(0.55, '#5a9a5a'); bg.addColorStop(1, '#3d7a3d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Cartoon clouds
  for (let i = 0; i < 5; i++) {
    const cx = ((pseudoRand(i * 27) * W + t * 15) % (W + 200)) - 100;
    const cy = H * (0.05 + pseudoRand(i * 11) * 0.2);
    const sc = 0.8 + pseudoRand(i) * 0.5;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
    ctx.fillStyle = '#fff';
    [[-35, 5, 22], [0, 0, 30], [35, 5, 22], [18, -12, 20], [-18, -12, 20]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fill(); });
    ctx.beginPath(); ctx.moveTo(-57, 8); ctx.lineTo(57, 8); ctx.lineTo(57, 28); ctx.lineTo(-57, 28); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // House
  ctx.fillStyle = '#e8c870'; ctx.fillRect(W * 0.6, H * 0.25, W * 0.3, H * 0.3);
  ctx.fillStyle = '#c85050'; ctx.beginPath(); ctx.moveTo(W * 0.57, H * 0.25); ctx.lineTo(W * 0.75, H * 0.1); ctx.lineTo(W * 0.93, H * 0.25); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a4020'; ctx.beginPath(); ctx.roundRect(W * 0.71, H * 0.38, W * 0.08, H * 0.17, 4); ctx.fill();

  // TOM
  const tomX = ((t * 120) % (W + 200)) - 100, tomY = H * 0.55 - 5 * Math.abs(Math.sin(t * 8));
  ctx.save(); ctx.translate(tomX, tomY + Math.sin(t * 8) * 3);
  ctx.fillStyle = '#8899cc';
  ctx.beginPath(); ctx.ellipse(0, 0, 28, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, -14, 20, 18, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, -28); ctx.lineTo(8, -40); ctx.lineTo(24, -32); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(30, -25); ctx.lineTo(40, -38); ctx.lineTo(42, -24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(18, -16, 6, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(30, -16, 6, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(20, -15, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(32, -15, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8899cc'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-28, 8); ctx.quadraticCurveTo(-50, -20 + 20 * Math.sin(t * 5), -35, -30); ctx.stroke();
  const lP = t * 8;
  ctx.strokeStyle = '#7788bb'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-5, 18); ctx.lineTo(-15 + 8 * Math.sin(lP), 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, 18); ctx.lineTo(0 + 8 * Math.sin(lP + Math.PI), 40); ctx.stroke();
  // Speed lines
  for (let i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(255,220,50,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-30 - i * 18, -8 + i * 5); ctx.lineTo(-50 - i * 18, -8 + i * 5); ctx.stroke(); }
  ctx.restore();

  // JERRY
  const jerryX = ((t * 180 + 130) % (W + 200)) - 100, jerryY = H * 0.57 - 3 * Math.abs(Math.sin(t * 10));
  ctx.save(); ctx.translate(jerryX, jerryY);
  ctx.fillStyle = '#c8844a';
  ctx.beginPath(); ctx.ellipse(0, 0, 14, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(12, -8, 10, 9, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#eead7a';
  ctx.beginPath(); ctx.ellipse(8, -6, 5, 7, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(18, -6, 5, 7, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(14, -8, 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff9999'; ctx.beginPath(); ctx.arc(16, -4, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ═══════════════════════════════════════════════════════════════════
// GHIBLI ANIME — Studio Ghibli painterly magic
// ═══════════════════════════════════════════════════════════════════
function drawGhibliAnime(ctx, W, H, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.5);
  sky.addColorStop(0, '#4a90d0'); sky.addColorStop(0.5, '#87bce8'); sky.addColorStop(1, '#c0dff5');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.5);

  drawPhotoClouds(ctx, W, H, t, 0.06, 5, 6);
  drawSunDisk(ctx, W * 0.75, H * 0.12, H * 0.045, '#fff8e0', '255,220,100', 60);

  // Green meadow
  const meadow = ctx.createLinearGradient(0, H * 0.5, 0, H);
  meadow.addColorStop(0, '#4a9a4a'); meadow.addColorStop(0.3, '#3a7a3a'); meadow.addColorStop(0.7, '#2a5a2a'); meadow.addColorStop(1, '#1a3a1a');
  ctx.fillStyle = meadow; ctx.fillRect(0, H * 0.5, W, H);

  // Rolling hills
  for (let hill = 0; hill < 5; hill++) {
    const hX = W * (hill / 5) + pseudoRand(hill * 37) * W * 0.2;
    const hR = W * (0.15 + pseudoRand(hill * 13) * 0.12);
    const hY = H * (0.5 + pseudoRand(hill * 23) * 0.08);
    const hG = ctx.createRadialGradient(hX, hY, 0, hX, hY, hR);
    hG.addColorStop(0, `hsl(${110 + pseudoRand(hill) * 20},55%,${40 + pseudoRand(hill * 7) * 10}%)`);
    hG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = hG; ctx.fillRect(0, H * 0.45, W, H * 0.15);
  }

  // Trees with Ghibli character
  for (let i = 0; i < 10; i++) {
    const tx = (i / 10) * W + pseudoRand(i * 43) * (W / 10 * 0.6);
    const th = H * (0.2 + pseudoRand(i * 31) * 0.18), tw = th * 0.45;
    const ty = H * (0.55 + pseudoRand(i * 13) * 0.08);
    const hue = 105 + pseudoRand(i * 17) * 25;
    const sway = 8 * Math.sin(t * 0.6 + i * 1.5);
    ctx.save();
    ctx.fillStyle = '#3d2010'; ctx.fillRect(tx - 7, ty - th * 0.18, 14, th * 0.18);
    ctx.fillStyle = `hsl(${hue},55%,22%)`;
    ctx.beginPath(); ctx.ellipse(tx + sway + 8, ty - th * 0.62 + 15, tw * 1.05, tw * 0.7, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `hsl(${hue},58%,30%)`;
    ctx.beginPath(); ctx.ellipse(tx + sway, ty - th * 0.65, tw, tw * 0.65, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `hsl(${hue + 8},58%,40%)`;
    ctx.beginPath(); ctx.ellipse(tx + sway - tw * 0.15, ty - th * 0.75, tw * 0.7, tw * 0.48, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Totoro spirit (subtle, translucent)
  const totX = W * 0.2, totY = H * 0.65;
  const totPulse = 0.6 + 0.4 * Math.sin(t * 0.5);
  ctx.save(); ctx.globalAlpha = totPulse * 0.35;
  ctx.fillStyle = '#3a5a3a';
  ctx.beginPath(); ctx.ellipse(totX, totY, 35, 45, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(totX, totY - 30, 20, 25, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(totX - 15, totY - 50); ctx.lineTo(totX - 20, totY - 65); ctx.lineTo(totX - 8, totY - 52); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(totX + 15, totY - 50); ctx.lineTo(totX + 20, totY - 65); ctx.lineTo(totX + 8, totY - 52); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(totX - 6, totY - 33, 5, 6, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(totX + 6, totY - 33, 5, 6, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(totX - 5, totY - 32, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(totX + 7, totY - 32, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Soot sprites
  for (let i = 0; i < 15; i++) {
    const sx = ((pseudoRand(i * 67) * W + t * 8) % W), sy = H * 0.6 + pseudoRand(i * 41) * H * 0.3;
    const sP = Math.sin(t * 2 + i * 0.8) * 0.5 + 0.5;
    ctx.save(); ctx.globalAlpha = sP * 0.7;
    ctx.fillStyle = '#111';
    ctx.beginPath(); ctx.arc(sx, sy, 5 + pseudoRand(i) * 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx - 2, sy - 2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(sx + 2, sy - 2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

// ═══════════════════════════════════════════════════════════════════
// ACTION ANIME — Shonen battle
// ═══════════════════════════════════════════════════════════════════
function drawActionAnime(ctx, W, H, t) {
  // Dark battle sky
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
  sky.addColorStop(0, '#080010'); sky.addColorStop(0.3, '#120020'); sky.addColorStop(0.7, '#1a0030'); sky.addColorStop(1, '#100025');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // Speed lines (radial burst)
  ctx.save();
  const centerX = W * 0.5, centerY = H * 0.45;
  for (let i = 0; i < 40; i++) {
    const ang = (i / 40) * Math.PI * 2;
    const speed = (t * 3 + i * 0.15) % 1;
    const rStart = W * 0.04 + speed * W * 0.06;
    const rEnd = rStart + W * (0.08 + pseudoRand(i * 7) * 0.12);
    const lineAlpha = (1 - speed) * (0.5 + pseudoRand(i) * 0.4);
    ctx.strokeStyle = `rgba(255,255,255,${lineAlpha})`; ctx.lineWidth = 1 + pseudoRand(i) * 2;
    ctx.beginPath(); ctx.moveTo(centerX + Math.cos(ang) * rStart, centerY + Math.sin(ang) * rStart); ctx.lineTo(centerX + Math.cos(ang) * rEnd, centerY + Math.sin(ang) * rEnd); ctx.stroke();
  }
  ctx.restore();

  // Energy aura
  for (let ring = 0; ring < 4; ring++) {
    const ringR = (H * 0.2 + ring * H * 0.06) * (0.85 + 0.15 * Math.sin(t * 5 + ring));
    const ringA = (0.2 - ring * 0.04) * Math.abs(Math.sin(t * 3 + ring));
    const rG = ctx.createRadialGradient(centerX, centerY, ringR - 10, centerX, centerY, ringR + 10);
    const colors = ['#ff8c00', '#ff4400', '#ffcc00', '#8800ff'];
    rG.addColorStop(0, 'rgba(0,0,0,0)'); rG.addColorStop(0.5, colors[ring].replace('#', 'rgba(').replace(/(..)(..)(..)/, (m, r, g, b) => `${parseInt(r, 16)},${parseInt(g, 16)},${parseInt(b, 16)},${ringA})`)); rG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rG; ctx.fillRect(0, 0, W, H);
  }

  // Fighter silhouette
  const fighterX = centerX, fighterY = centerY + 30;
  ctx.save(); ctx.shadowBlur = 40; ctx.shadowColor = 'rgba(255,150,0,0.8)';
  ctx.fillStyle = 'rgba(20,10,40,0.95)';
  ctx.beginPath(); ctx.ellipse(fighterX, fighterY - 35, 15, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(fighterX, fighterY, 20, 30, 0, 0, Math.PI * 2); ctx.fill();
  const armPhase = Math.sin(t * 4);
  ctx.beginPath(); ctx.moveTo(fighterX - 20, fighterY - 10); ctx.lineTo(fighterX - 50 + armPhase * 20, fighterY - 30); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(20,10,40,0.95)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(fighterX + 20, fighterY - 10); ctx.lineTo(fighterX + 50 - armPhase * 20, fighterY + 10); ctx.stroke();
  ctx.restore();

  // Ki blast
  const blastPhase = (t * 1.5) % 2;
  if (blastPhase < 1) {
    const bR = blastPhase * W * 0.4;
    const bA = 1 - blastPhase;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const bG = ctx.createRadialGradient(fighterX + bR * 0.5, fighterY - 10, 0, fighterX + bR * 0.5, fighterY - 10, bR * 0.4);
    bG.addColorStop(0, `rgba(255,255,200,${bA * 0.9})`); bG.addColorStop(0.3, `rgba(255,200,0,${bA * 0.7})`); bG.addColorStop(0.7, `rgba(255,100,0,${bA * 0.4})`); bG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bG; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  // Impact effect text
  if (Math.sin(t * 2) > 0.7) {
    ctx.save(); ctx.font = `bold ${Math.floor(H * 0.12)}px Impact, sans-serif`; ctx.textAlign = 'center';
    ctx.fillStyle = '#ff8c00'; ctx.shadowBlur = 30; ctx.shadowColor = '#ff4400';
    ctx.fillText('バーン!', W * 0.5, H * 0.28);
    ctx.restore();
  }

  // Dust/debris
  for (let d = 0; d < 30; d++) {
    const dp = (t * 2 + pseudoRand(d * 37) * 3) % 3;
    const dx = centerX + (pseudoRand(d * 53) - 0.5) * W * 0.6 * dp;
    const dy = fighterY + pseudoRand(d * 41) * H * 0.2 * dp;
    const ds = 3 + pseudoRand(d) * 6;
    const da = Math.max(0, 0.5 - dp / 3);
    ctx.fillStyle = `rgba(100,80,50,${da})`; ctx.beginPath(); ctx.arc(dx, dy, ds, 0, Math.PI * 2); ctx.fill();
  }
}

// ═══════════════════════════════════════════════════════════════════
// PIXAR 3D — CG animated world
// ═══════════════════════════════════════════════════════════════════
function drawPixar3D(ctx, W, H, t) {
  // Warm sunny sky
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
  sky.addColorStop(0, '#4a80d0'); sky.addColorStop(0.4, '#7aaae0'); sky.addColorStop(0.7, '#b0cef0'); sky.addColorStop(1, '#d8eaff');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.6);
  drawPhotoClouds(ctx, W, H, t, 0.04, 5, 7);
  drawSunDisk(ctx, W * 0.78, H * 0.1, H * 0.04, '#fff8e0', '255,220,100', 60);

  // Green ground
  const gG = ctx.createLinearGradient(0, H * 0.6, 0, H);
  gG.addColorStop(0, '#5ab050'); gG.addColorStop(0.3, '#4a9040'); gG.addColorStop(0.7, '#3a7030'); gG.addColorStop(1, '#2a5020');
  ctx.fillStyle = gG; ctx.fillRect(0, H * 0.6, W, H);

  // Flowers
  for (let f = 0; f < 40; f++) {
    const fx = pseudoRand(f * 43) * W, fy = H * 0.62 + pseudoRand(f * 29) * H * 0.35;
    const fH = pseudoRand(f * 17) * 360;
    ctx.fillStyle = `hsl(${fH},80%,65%)`; ctx.beginPath(); ctx.arc(fx, fy, 4 + pseudoRand(f) * 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe0a0'; ctx.beginPath(); ctx.arc(fx, fy, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a6a20'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + Math.sin(t + f) * 3, fy + 8 + pseudoRand(f * 7) * 8); ctx.stroke();
  }

  // Round Pixar character
  const cX = W * 0.45, cY = H * 0.55, cBob = Math.sin(t * 1.5) * 6;
  ctx.save(); ctx.translate(cX, cY + cBob);
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(0, 40, 35, 10, 0, 0, Math.PI * 2); ctx.fill();
  // Body
  const bodyG = ctx.createRadialGradient(-15, -15, 5, 0, 0, 42);
  bodyG.addColorStop(0, '#ff9a6a'); bodyG.addColorStop(0.5, '#e86040'); bodyG.addColorStop(1, '#b03020');
  ctx.fillStyle = bodyG; ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
  // Eye whites
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-12, -10, 14, 18, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(14, -10, 12, 16, 0.2, 0, Math.PI * 2); ctx.fill();
  // Pupils
  ctx.fillStyle = '#2244aa'; ctx.beginPath(); ctx.ellipse(-11, -8, 8, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(15, -8, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-10, -7, 5, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(16, -7, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-8, -10, 2, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(18, -10, 1.5, 0, Math.PI * 2); ctx.fill();
  // Smile
  ctx.strokeStyle = '#7a2010'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(2, 8, 16, 0.3, Math.PI - 0.3); ctx.stroke();
  // Arms waving
  ctx.fillStyle = '#e86040';
  ctx.save(); ctx.rotate(-0.5 + 0.3 * Math.sin(t * 1.5)); ctx.beginPath(); ctx.ellipse(-42, 0, 16, 8, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.save(); ctx.rotate(0.5 + 0.3 * Math.sin(t * 1.5 + 1)); ctx.beginPath(); ctx.ellipse(42, 0, 16, 8, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.restore();

  // Sparkles / stars
  for (let i = 0; i < 25; i++) {
    const sx = pseudoRand(i * 67) * W, sy = pseudoRand(i * 41) * H;
    const sp = Math.sin(t * 3 + i * 1.4) * 0.5 + 0.5;
    if (sp > 0.4) {
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(t + i);
      ctx.fillStyle = `rgba(255,220,50,${(sp - 0.4) * 0.9})`;
      const ss = 4 + (sp - 0.4) * 8;
      ctx.beginPath(); for (let p = 0; p < 4; p++) { ctx.lineTo(Math.cos((p / 4) * Math.PI * 2) * ss, Math.sin((p / 4) * Math.PI * 2) * ss); ctx.lineTo(Math.cos(((p + 0.5) / 4) * Math.PI * 2) * ss * 0.4, Math.sin(((p + 0.5) / 4) * Math.PI * 2) * ss * 0.4); }
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
// DEFAULT — abstract generative
// ═══════════════════════════════════════════════════════════════════
function drawDefault(ctx, W, H, t, prompt) {
  const isWarm = /warm|sun|gold|fire|desert|love/.test(prompt.toLowerCase());
  const isCool = /cool|ice|space|cyber|ocean|night/.test(prompt.toLowerCase());
  const hBase = isWarm ? 30 : (isCool ? 220 : 270);

  const bg = ctx.createLinearGradient(0, 0, W * 0.5, H);
  bg.addColorStop(0, `hsl(${hBase},80%,5%)`); bg.addColorStop(0.5, `hsl(${hBase + 30},70%,8%)`); bg.addColorStop(1, `hsl(${hBase + 60},60%,12%)`);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // Energy ribbons
  for (let r = 0; r < 8; r++) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.strokeStyle = `hsla(${hBase + r * 15},100%,65%,${0.04 + pseudoRand(r * 37) * 0.08})`;
    ctx.lineWidth = 2 + pseudoRand(r) * 4;
    ctx.shadowBlur = 20; ctx.shadowColor = `hsla(${hBase + r * 15},100%,60%,0.15)`;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * W;
      const y = H * 0.5 + H * 0.25 * Math.sin(x * 0.005 + t * (0.3 + r * 0.1) + r) + H * 0.1 * Math.sin(x * 0.01 + t * 0.5 + r * 1.3) + H * 0.05 * fbm(x * 0.01, t + r);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
  }

  // Particle constellation
  for (let i = 0; i < 150; i++) {
    const ang = (i / 150) * Math.PI * 6 + t * (0.1 + pseudoRand(i) * 0.2);
    const r2 = (0.1 + pseudoRand(i * 17) * 0.35) * Math.min(W, H);
    const px = W * 0.5 + Math.cos(ang) * r2, py = H * 0.5 + Math.sin(ang * 0.7) * r2 * 0.6;
    const pulse = Math.sin(t * (1.5 + pseudoRand(i) * 2) + i * 0.3) * 0.5 + 0.5;
    const ph = hBase + pseudoRand(i * 53) * 60;
    ctx.save(); ctx.shadowBlur = 12; ctx.shadowColor = `hsla(${ph},100%,65%,${pulse})`;
    ctx.fillStyle = `hsla(${ph},100%,70%,${pulse * 0.7})`;
    ctx.beginPath(); ctx.arc(px, py, 2 + pulse * 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  ctx.save(); ctx.font = `bold ${Math.floor(W * 0.028)}px 'Inter',sans-serif`; ctx.textAlign = 'center';
  ctx.fillStyle = `hsla(${hBase + 30},80%,80%,0.5)`; ctx.shadowBlur = 20; ctx.shadowColor = `hsla(${hBase},100%,60%,0.3)`;
  ctx.fillText(prompt.length > 55 ? prompt.substring(0, 55) + '...' : prompt, W * 0.5, H * 0.12);
  ctx.restore();
}

// ─── UTILITIES ───────────────────────────────────────────────────────────────

function pseudoRand(seed) {
  let s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function speakNarratorScript(text) {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  utterance.pitch = 1.0;
  utterance.volume = 0.85;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.name.includes('Daniel') || v.name.includes('Natural') || v.lang === 'en-GB');
  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
}

