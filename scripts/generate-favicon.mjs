/**
 * Generates src/app/favicon.ico (16px + 32px) from the same geometry as
 * src/app/icon.svg — "The Thread / Exchange Knot" — with no dependencies.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const PATH_SEGMENTS = [
  [[10, 44], [10, 27], [22, 16], [35, 19]],
  [[35, 19], [47, 22], [50, 36], [40, 42]],
  [[40, 42], [30, 48], [21, 40], [27, 31]],
  [[27, 31], [33, 22], [44, 24], [50, 33]],
];

const IVORY = [247, 243, 234];
const COBALT = [36, 80, 232];
const CORAL = [232, 106, 80];
const STROKE_RADIUS = 2.75;
const CORNER_RADIUS = 12;
const DOT = { x: 54, y: 36, r: 4 };

function bezier([p0, p1, p2, p3], t) {
  const u = 1 - t;
  const w0 = u * u * u;
  const w1 = 3 * u * u * t;
  const w2 = 3 * u * t * t;
  const w3 = t * t * t;
  return [
    w0 * p0[0] + w1 * p1[0] + w2 * p2[0] + w3 * p3[0],
    w0 * p0[1] + w1 * p1[1] + w2 * p2[1] + w3 * p3[1],
  ];
}

const points = [];
for (const segment of PATH_SEGMENTS) {
  for (let i = 0; i <= 120; i += 1) {
    points.push(bezier(segment, i / 120));
  }
}

function distanceToPath(x, y) {
  let best = Infinity;
  for (let i = 0; i < points.length - 1; i += 1) {
    const [ax, ay] = points[i];
    const [bx, by] = points[i + 1];
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    const t = lenSq ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / lenSq)) : 0;
    const px = ax + t * dx;
    const py = ay + t * dy;
    const dist = Math.hypot(x - px, y - py);
    if (dist < best) best = dist;
  }
  return best;
}

function insideRoundedRect(x, y, size, radius) {
  const cx = Math.min(Math.max(x, radius), size - radius);
  const cy = Math.min(Math.max(y, radius), size - radius);
  return Math.hypot(x - cx, y - cy) <= radius;
}

function sampleColour(x, y, size) {
  if (!insideRoundedRect(x, y, size, CORNER_RADIUS)) return [0, 0, 0, 0];
  if (Math.hypot(x - DOT.x, y - DOT.y) <= DOT.r) return [...CORAL, 255];
  if (distanceToPath(x, y) <= STROKE_RADIUS) return [...COBALT, 255];
  return [...IVORY, 255];
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

function makePng(size) {
  const raw = Buffer.alloc(size * (size * 4 + 1));
  const oversample = 3;
  for (let y = 0; y < size; y += 1) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0;
    for (let x = 0; x < size; x += 1) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < oversample; sy += 1) {
        for (let sx = 0; sx < oversample; sx += 1) {
          const px = ((x + (sx + 0.5) / oversample) * 64) / size;
          const py = ((y + (sy + 0.5) / oversample) * 64) / size;
          const [cr, cg, cb, ca] = sampleColour(px, py, 64);
          r += cr * ca;
          g += cg * ca;
          b += cb * ca;
          a += ca;
        }
      }
      const count = oversample * oversample;
      const offset = rowStart + 1 + x * 4;
      const alpha = a / count;
      raw[offset] = alpha ? Math.round(r / a) : 0;
      raw[offset + 1] = alpha ? Math.round(g / a) : 0;
      raw[offset + 2] = alpha ? Math.round(b / a) : 0;
      raw[offset + 3] = Math.round(alpha);
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const images = [16, 32].map((size) => ({ size, data: makePng(size) }));
const header = Buffer.alloc(6 + images.length * 16);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);
let offset = header.length;
images.forEach((image, index) => {
  const entry = 6 + index * 16;
  header[entry] = image.size === 256 ? 0 : image.size;
  header[entry + 1] = image.size === 256 ? 0 : image.size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(image.data.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += image.data.length;
});

const target = path.join(process.cwd(), "src", "app", "favicon.ico");
fs.writeFileSync(target, Buffer.concat([header, ...images.map((image) => image.data)]));
console.log(`Wrote ${target}`);
