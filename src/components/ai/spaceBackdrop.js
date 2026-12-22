const NEBULA_SIZE = 400; // px, painted once and stretched to cover the screen
const AREA_PER_STAR = 650; // px² of backdrop per distant star
const BAND_ANGLE = -0.55; // radians, tilt of the Milky Way across the screen
const SEED = 7; // fixed so the sky looks the same on every visit and resize

const createRandom = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hexToRgb = (hex) => {
  const value = parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const rgba = ([r, g, b], alpha) => `rgba(${r}, ${g}, ${b}, ${alpha})`;
const darken = (rgb, amount) => rgb.map((c) => Math.round(c * amount));
const mix = (a, b, t) => a + (b - a) * t;
const smoothstep = (from, to, value) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

const createCanvas = (width, height) => {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(width);
  canvas.height = Math.ceil(height);
  return canvas;
};

/** Layered value noise: big soft shapes plus ever finer detail, roughly 0–1. */
const createNoise = (random) => {
  const grid = Float32Array.from({ length: 256 * 256 }, random);
  const sample = (x, y) => {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const tx = smoothstep(0, 1, x - x0);
    const ty = smoothstep(0, 1, y - y0);
    const at = (gx, gy) => grid[((gy & 255) << 8) | (gx & 255)];
    return mix(
      mix(at(x0, y0), at(x0 + 1, y0), tx),
      mix(at(x0, y0 + 1), at(x0 + 1, y0 + 1), tx),
      ty,
    );
  };
  return (x, y, octaves) => {
    let total = 0;
    let amplitude = 0.5;
    for (let i = 0; i < octaves; i++) {
      // The offset keeps the octaves' grid lines from lining up
      total += sample(x + i * 37.7, y + i * 17.3) * amplitude;
      x *= 2;
      y *= 2;
      amplitude /= 2;
    }
    return total;
  };
};

/** How close a point (0–1 coordinates) is to the middle of the Milky Way. */
const getBand = (x, y, width) => {
  const distance =
    (x - 0.5) * Math.sin(-BAND_ANGLE) + (y - 0.5) * Math.cos(BAND_ANGLE);
  return Math.exp(-((distance / width) ** 2));
};

const paintNebula = (noise, space, { denim, teal, sky, olive }) => {
  const canvas = createCanvas(NEBULA_SIZE, NEBULA_SIZE);
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(NEBULA_SIZE, NEBULA_SIZE);

  for (let py = 0; py < NEBULA_SIZE; py++) {
    for (let px = 0; px < NEBULA_SIZE; px++) {
      const x = px / NEBULA_SIZE;
      const y = py / NEBULA_SIZE;
      // Bending the coordinates with more noise turns blobs into wispy gas
      const warp = noise(x * 3 + 50, y * 3 + 50, 3) - 0.45;
      const gas = noise(x * 5 + warp * 3, y * 5 - warp * 3, 6);
      const hue = noise(x * 3 + 90, y * 3 + 20, 3);
      const dust = noise(x * 9 + warp * 5 + 130, y * 9 + 70, 5);

      const band = getBand(x + warp * 0.2, y + warp * 0.2, 0.17);
      const core = getBand(x + warp * 0.2, y + warp * 0.2, 0.06);
      const cloud = smoothstep(0.35, 0.8, gas) * (0.1 + band * 0.36);
      const lanes = 1 - smoothstep(0.45, 0.65, dust) * band * 0.8;
      const glow = core * smoothstep(0.3, 0.75, gas) * 0.12;
      const tealness = smoothstep(0.4, 0.65, hue);

      const i = (py * NEBULA_SIZE + px) * 4;
      for (let c = 0; c < 3; c++) {
        const gasColor = mix(denim[c], teal[c], tealness);
        image.data[i + c] =
          space[c] +
          (gasColor * cloud + mix(sky[c], olive[c], 0.5) * glow) * lanes;
      }
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
};

const paintPlanetTexture = (noise, { denim, teal, sky }) => {
  const size = 256;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const x = (i % size) / size;
    const y = Math.floor(i / size) / size;
    const warp = noise(x * 4 + 10, y * 4 + 10, 4);
    // Stretched along x so the noise reads as bands of cloud
    const bands = noise(x * 2 + warp, y * 12 + x * 3 + warp * 2, 5);
    const light = smoothstep(0.35, 0.7, bands);
    const tealness = smoothstep(0.35, 0.65, warp);
    for (let c = 0; c < 3; c++) {
      const base = mix(denim[c], teal[c], tealness) * 0.7;
      image.data[i * 4 + c] = mix(base, sky[c], light);
    }
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
};

const paintPlanet = (texture, radius, dpr, space, { sky }) => {
  const glowRadius = radius * 1.12;
  const size = glowRadius * 2;
  const canvas = createCanvas(size * dpr, size * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.translate(glowRadius, glowRadius);

  const glow = ctx.createRadialGradient(0, 0, radius * 0.97, 0, 0, glowRadius);
  glow.addColorStop(0, rgba(sky, 0.5));
  glow.addColorStop(0.3, rgba(sky, 0.16));
  glow.addColorStop(1, rgba(sky, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(-glowRadius, -glowRadius, size, size);

  // The sun is up and to the right: fade the atmosphere out on the night side
  ctx.globalCompositeOperation = "destination-in";
  const daylight = ctx.createLinearGradient(
    radius * 0.7,
    -radius * 0.7,
    -radius * 0.5,
    radius * 0.5,
  );
  daylight.addColorStop(0, "rgba(0, 0, 0, 1)");
  daylight.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = daylight;
  ctx.fillRect(-glowRadius, -glowRadius, size, size);
  ctx.globalCompositeOperation = "source-over";

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(texture, -radius, -radius, radius * 2, radius * 2);

  const night = ctx.createRadialGradient(
    -radius * 0.45,
    radius * 0.45,
    radius * 0.6,
    -radius * 0.45,
    radius * 0.45,
    radius * 1.64,
  );
  night.addColorStop(0, rgba(space, 1));
  night.addColorStop(0.45, rgba(space, 0.93));
  night.addColorStop(0.8, rgba(space, 0.55));
  night.addColorStop(1, rgba(space, 0.1));
  ctx.fillStyle = night;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);

  return { canvas, size };
};

const paintStars = (ctx, width, height, palette) => {
  const random = createRandom(SEED + 1);
  const tints = [palette.sky, palette.olive];
  const count = Math.round((width * height) / AREA_PER_STAR);

  for (let i = 0; i < count; i++) {
    const x = random();
    const y = random();
    const roll = random();
    const brightness = random();
    const tint = random();
    // Keep every star inside the Milky Way but only some of those outside it
    if (roll > 0.35 + getBand(x, y, 0.16) * 0.65) continue;

    const color = tint < 0.7 ? [255, 255, 255] : tints[tint < 0.88 ? 0 : 1];
    const isBright = brightness > 0.985;
    const radius = isBright ? 1.3 : 0.35 + brightness * 0.45;
    const cx = x * width;
    const cy = y * height;

    if (isBright) {
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 9);
      halo.addColorStop(0, rgba(color, 0.35));
      halo.addColorStop(1, rgba(color, 0));
      ctx.fillStyle = halo;
      ctx.fillRect(cx - 9, cy - 9, 18, 18);
    }
    ctx.fillStyle = rgba(color, isBright ? 0.95 : 0.2 + brightness * 0.5);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }
};

/**
 * Paints the static outer-space scenery once and returns it as layers that are
 * cheap to redraw every frame. `palette` holds hex colors, keyed by token name.
 */
export const createSpaceBackdrop = (palette) => {
  const colors = Object.fromEntries(
    Object.entries(palette).map(([name, hex]) => [name, hexToRgb(hex)]),
  );
  const space = darken(colors.ink, 0.22);
  const noise = createNoise(createRandom(SEED));
  const nebula = paintNebula(noise, space, colors);
  const planetTexture = paintPlanetTexture(noise, colors);

  let width = 0;
  let height = 0;
  let sky = null;
  let planet = null;

  const resize = (nextWidth, nextHeight, dpr) => {
    width = nextWidth;
    height = nextHeight;

    // Oversized so the parallax offset never shows its edges
    const skyWidth = width * 1.2;
    const skyHeight = height * 1.2;
    sky = createCanvas(skyWidth * dpr, skyHeight * dpr);
    const ctx = sky.getContext("2d");
    ctx.scale(dpr, dpr);
    const cover = Math.max(skyWidth, skyHeight);
    ctx.drawImage(
      nebula,
      (skyWidth - cover) / 2,
      (skyHeight - cover) / 2,
      cover,
      cover,
    );
    paintStars(ctx, skyWidth, skyHeight, colors);

    const radius = Math.min(width * 0.45, height * 0.6);
    planet = paintPlanet(planetTexture, radius, dpr, space, colors);
  };

  /** `camera` is the starfield camera; nearer layers shift further. */
  const draw = (ctx, camera) => {
    ctx.drawImage(
      sky,
      -width * 0.1 - camera.x * width * 0.3,
      -height * 0.1 - camera.y * height * 0.3,
      width * 1.2,
      height * 1.2,
    );
    ctx.drawImage(
      planet.canvas,
      width * 0.06 - planet.size / 2 - camera.x * width * 0.7,
      height * 1.02 - planet.size / 2 - camera.y * height * 0.7,
      planet.size,
      planet.size,
    );
  };

  return { resize, draw };
};
