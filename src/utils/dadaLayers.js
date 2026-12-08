import dadaSourceImg from '../assets/ghumakkad-dada.webp.png';

let cachedLayersPromise = null;

// Crop frame around character inside 1672x941 source asset
const CROP = { x: 580, y: 28, w: 502, h: 892 };

// Neck pivot inside source coordinates -> percentage of CROP
const NECK_PIVOT = {
  xPct: (((860 - CROP.x) / CROP.w) * 100).toFixed(2) + '%',
  yPct: (((462 - CROP.y) / CROP.h) * 100).toFixed(2) + '%',
};

const LEFT_EYE_TOP = [
  [749, 314],
  [756, 311],
  [764, 300],
  [776, 297],
  [788, 297],
  [796, 301],
  [803, 306],
];
const LEFT_EYE_BOT = [
  [749, 319],
  [756, 330],
  [768, 331],
  [778, 329],
  [790, 324],
  [798, 320],
  [803, 313],
];

const RIGHT_EYE_TOP = [
  [861, 287],
  [868, 282],
  [876, 275],
  [886, 270],
  [898, 271],
  [908, 275],
  [917, 281],
];
const RIGHT_EYE_BOT = [
  [861, 291],
  [868, 296],
  [878, 300],
  [890, 299],
  [902, 297],
  [911, 294],
  [917, 289],
];

function samplePolylineY(points, x) {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    if (x >= x0 && x <= x1) {
      const t = (x - x0) / Math.max(1, x1 - x0);
      return y0 + (y1 - y0) * t;
    }
  }
  return points[points.length - 1][1];
}

function getEyeSocketAlpha(x, y, topPts, botPts) {
  const minX = topPts[0][0];
  const maxX = topPts[topPts.length - 1][0];
  if (x < minX || x > maxX) return 0;
  const topY = samplePolylineY(topPts, x);
  const botY = samplePolylineY(botPts, x);
  if (y < topY - 1 || y > botY + 1) return 0;

  // Soft 1.2px edge blend
  const distTop = y - topY;
  const distBot = botY - y;
  const distX = Math.min(x - minX, maxX - x);
  const minDist = Math.min(distTop, distBot, distX);
  if (minDist >= 1.2) return 1;
  if (minDist <= -0.8) return 0;
  return (minDist + 0.8) / 2.0;
}

function createCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function extractIrisDataUrl(srcData, fullW, cx, cy, radius, socketTop, socketBot) {
  const size = Math.ceil(radius * 2 + 6);
  const half = Math.floor(size / 2);
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');
  if (!ctx) return null;

  const out = ctx.createImageData(size, size);
  const dst = out.data;

  for (let dy = 0; dy < size; dy++) {
    for (let dx = 0; dx < size; dx++) {
      const sx = Math.round(cx - half + dx);
      const sy = Math.round(cy - half + dy);
      const p = (sy * fullW + sx) * 4;
      const dp = (dy * size + dx) * 4;

      const r = srcData[p];
      const g = srcData[p + 1];
      const b = srcData[p + 2];
      const a = srcData[p + 3];

      const dist = Math.hypot(sx - cx, sy - cy);
      const insideSocket = getEyeSocketAlpha(sx, sy, socketTop, socketBot) > 0.15;

      // Exclude warm skin pixels & outer sclera pixels outside the inner pupil/catchlight core
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const isOuterWhite = minC > 195 && maxC - minC < 20 && dist > radius * 0.56;
      const isWarmSkin = r > 180 && g > 95 && b < 115 && r - b > 48;

      if (!insideSocket || a === 0 || dist > radius + 0.8 || isOuterWhite || isWarmSkin) {
        dst[dp + 3] = 0;
        continue;
      }

      const edgeAlpha = dist > radius - 1.2 ? Math.max(0, (radius + 0.8 - dist) / 2.0) : 1;
      dst[dp] = r;
      dst[dp + 1] = g;
      dst[dp + 2] = b;
      dst[dp + 3] = Math.round(a * edgeAlpha);
    }
  }

  ctx.putImageData(out, 0, 0);
  return {
    src: c.toDataURL('image/png'),
    box: {
      leftPct: (((cx - half - CROP.x) / CROP.w) * 100).toFixed(2) + '%',
      topPct: (((cy - half - CROP.y) / CROP.h) * 100).toFixed(2) + '%',
      widthPct: ((size / CROP.w) * 100).toFixed(2) + '%',
      heightPct: ((size / CROP.h) * 100).toFixed(2) + '%',
    },
  };
}

/**
 * Separates the official Ghumakkad Dada illustration into seamless aligned layers:
 *   - fullCutout: single transparent cutout (for mobile/reduced-motion/static fallback)
 *   - bodyLayer: stationary shoulders, scarf, waistcoat, folded arms & upper neck anchor
 *   - headLayer: turban, face, moustache & eyelids with transparent eye sockets
 *   - scleraLayer: clean off-white sclera ovals placed behind moving irises
 *   - leftIris & rightIris: original iris/pupil/catchlight sprites extracted from source
 */
export function getDadaLayers() {
  if (cachedLayersPromise) return cachedLayersPromise;

  cachedLayersPromise = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const baseCanvas = createCanvas(w, h);
        const baseCtx = baseCanvas.getContext('2d', { willReadFrequently: true });
        if (!baseCtx) {
          resolve({ fallbackSrc: dadaSourceImg });
          return;
        }

        baseCtx.drawImage(img, 0, 0);
        const baseImgData = baseCtx.getImageData(0, 0, w, h);
        const data = baseImgData.data;
        const total = w * h;
        const visited = new Uint8Array(total);
        const bgMask = new Uint8Array(total);

        const isOuterWhite = (idx) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          return Math.min(r, g, b) >= 246 && Math.max(r, g, b) - Math.min(r, g, b) <= 8;
        };

        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;
        const trySeed = (x, y) => {
          const idx = y * w + x;
          if (!visited[idx] && isOuterWhite(idx)) {
            visited[idx] = 1;
            bgMask[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          trySeed(x, 0);
          trySeed(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          trySeed(0, y);
          trySeed(w - 1, y);
        }

        // Also seed small enclosed white pockets inside the lower-ear hair curls (excluding mouth/teeth)
        for (let y = 340; y <= 465; y++) {
          for (let x = 670; x <= 990; x++) {
            const inMouthBox = x >= 795 && x <= 895 && y >= 365 && y <= 425;
            if (!inMouthBox) {
              trySeed(x, y);
            }
          }
        }

        while (head < tail) {
          const idx = queue[head++];
          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) trySeed(x - 1, y);
          if (x < w - 1) trySeed(x + 1, y);
          if (y > 0) trySeed(x, y - 1);
          if (y < h - 1) trySeed(x, y + 1);
        }

        // Apply clean exterior transparency + 1px anti-aliasing
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            const p = idx * 4;
            if (bgMask[idx]) {
              data[p + 3] = 0;
              continue;
            }
            const touchesBg =
              (x > 0 && bgMask[idx - 1]) ||
              (x < w - 1 && bgMask[idx + 1]) ||
              (y > 0 && bgMask[idx - w]) ||
              (y < h - 1 && bgMask[idx + w]);

            if (touchesBg) {
              const min = Math.min(data[p], data[p + 1], data[p + 2]);
              const max = Math.max(data[p], data[p + 1], data[p + 2]);
              if (min > 224 && max - min <= 16) {
                data[p + 3] = Math.max(0, Math.min(255, Math.round((250 - min) * 9)));
              }
            }
          }
        }

        // Extract original Iris sprites before modifying sockets
        const leftIris = extractIrisDataUrl(
          data,
          w,
          778,
          311,
          15.5,
          LEFT_EYE_TOP,
          LEFT_EYE_BOT
        );
        const rightIris = extractIrisDataUrl(
          data,
          w,
          882,
          285,
          14.5,
          RIGHT_EYE_TOP,
          RIGHT_EYE_BOT
        );

        // Prepare Full Cutout, Body Layer, Head Layer, and Sclera Backing Layer inside CROP
        const fullCanvas = createCanvas(CROP.w, CROP.h);
        const bodyCanvas = createCanvas(CROP.w, CROP.h);
        const headCanvas = createCanvas(CROP.w, CROP.h);
        const scleraCanvas = createCanvas(CROP.w, CROP.h);

        const fullCtx = fullCanvas.getContext('2d');
        const bodyCtx = bodyCanvas.getContext('2d');
        const headCtx = headCanvas.getContext('2d');
        const scleraCtx = scleraCanvas.getContext('2d');

        if (!fullCtx || !bodyCtx || !headCtx || !scleraCtx) {
          resolve({ fallbackSrc: dadaSourceImg });
          return;
        }

        const fullImg = fullCtx.createImageData(CROP.w, CROP.h);
        const bodyImg = bodyCtx.createImageData(CROP.w, CROP.h);
        const headImg = headCtx.createImageData(CROP.w, CROP.h);
        const scleraImg = scleraCtx.createImageData(CROP.w, CROP.h);

        for (let cy = 0; cy < CROP.h; cy++) {
          const sy = CROP.y + cy;
          for (let cx = 0; cx < CROP.w; cx++) {
            const sx = CROP.x + cx;
            const sp = (sy * w + sx) * 4;
            const dp = (cy * CROP.w + cx) * 4;

            const r = data[sp];
            const g = data[sp + 1];
            const b = data[sp + 2];
            const a = data[sp + 3];

            // 1. Full Cutout
            fullImg.data[dp] = r;
            fullImg.data[dp + 1] = g;
            fullImg.data[dp + 2] = b;
            fullImg.data[dp + 3] = a;

            // 2. Stationary Body Layer (full below y=464, plus neck cap y=434..464 x=818..904)
            let bodyAlpha = 0;
            if (sy >= 464) {
              bodyAlpha = 1;
            } else if (sy >= 434 && sx >= 818 && sx <= 904) {
              bodyAlpha = Math.min(1, (sy - 434) / 18);
            }
            if (bodyAlpha > 0 && a > 0) {
              bodyImg.data[dp] = r;
              bodyImg.data[dp + 1] = g;
              bodyImg.data[dp + 2] = b;
              bodyImg.data[dp + 3] = Math.round(a * bodyAlpha);
            }

            // 3. Head Layer (above y=463, plus hair curls on left down to y=474, transparent eye sockets)
            let headAlpha = 0;
            const inNeckCol = sx >= 816 && sx <= 906;
            if (sy <= 454) {
              headAlpha = 1;
            } else if (inNeckCol && sy <= 463) {
              headAlpha = 1 - (sy - 454) / 9;
            } else if (!inNeckCol && sy <= 474) {
              headAlpha = 1 - Math.max(0, (sy - 466) / 8);
            }

            if (headAlpha > 0 && a > 0) {
              const leftSocket = getEyeSocketAlpha(sx, sy, LEFT_EYE_TOP, LEFT_EYE_BOT);
              const rightSocket = getEyeSocketAlpha(sx, sy, RIGHT_EYE_TOP, RIGHT_EYE_BOT);
              const socketKnockout = Math.max(leftSocket, rightSocket);

              headImg.data[dp] = r;
              headImg.data[dp + 1] = g;
              headImg.data[dp + 2] = b;
              headImg.data[dp + 3] = Math.round(a * headAlpha * (1 - socketKnockout));

              // 4. Clean off-white sclera backing strictly inside the eye sockets
              if (socketKnockout > 0.05) {
                scleraImg.data[dp] = 248;
                scleraImg.data[dp + 1] = 244;
                scleraImg.data[dp + 2] = 242;
                scleraImg.data[dp + 3] = 255;
              }
            }
          }
        }

        fullCtx.putImageData(fullImg, 0, 0);
        bodyCtx.putImageData(bodyImg, 0, 0);
        headCtx.putImageData(headImg, 0, 0);
        scleraCtx.putImageData(scleraImg, 0, 0);

        const toBoxPct = (x0, y0, bw, bh) => ({
          leftPct: (((x0 - CROP.x) / CROP.w) * 100).toFixed(2) + '%',
          topPct: (((y0 - CROP.y) / CROP.h) * 100).toFixed(2) + '%',
          widthPct: ((bw / CROP.w) * 100).toFixed(2) + '%',
          heightPct: ((bh / CROP.h) * 100).toFixed(2) + '%',
        });

        resolve({
          aspectRatio: CROP.w / CROP.h,
          neckPivot: NECK_PIVOT,
          fullCutoutSrc: fullCanvas.toDataURL('image/png'),
          bodySrc: bodyCanvas.toDataURL('image/png'),
          headSrc: headCanvas.toDataURL('image/png'),
          scleraSrc: scleraCanvas.toDataURL('image/png'),
          leftIris,
          rightIris,
          leftLidBox: toBoxPct(748, 296, 56, 36),
          rightLidBox: toBoxPct(860, 269, 58, 32),
        });
      } catch {
        resolve({ fallbackSrc: dadaSourceImg });
      }
    };
    img.onerror = () => resolve({ fallbackSrc: dadaSourceImg });
    img.src = dadaSourceImg;
  });

  return cachedLayersPromise;
}
