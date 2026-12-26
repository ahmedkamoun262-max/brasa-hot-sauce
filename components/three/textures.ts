import * as THREE from "three";
import type { Flavor } from "@/lib/products";

const DISPLAY = "Anton, Impact, Haettenschweiler, sans-serif";
const BODY = '"DM Sans Variable", "DM Sans", Arial, sans-serif';

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext("2d") };
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toTexture(canvas: HTMLCanvasElement, anisotropy = 8) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

function measureTracked(ctx: CanvasRenderingContext2D, text: string, spacing: number) {
  const chars = Array.from(text);
  return (
    chars.reduce((sum, char) => sum + ctx.measureText(char).width, 0) +
    spacing * Math.max(0, chars.length - 1)
  );
}

function drawTracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
  align: "left" | "center" | "right" = "left",
) {
  const chars = Array.from(text);
  const total = measureTracked(ctx, text, spacing);
  let cursor = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  const previous = ctx.textAlign;
  ctx.textAlign = "left";
  chars.forEach((char, index) => {
    ctx.fillText(char, cursor, y);
    cursor += ctx.measureText(char).width + (index < chars.length - 1 ? spacing : 0);
  });
  ctx.textAlign = previous;
}

function fitDisplay(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  minSize: number,
  spacing: number,
) {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `400 ${size}px ${DISPLAY}`;
    if (measureTracked(ctx, text, spacing) <= maxWidth) break;
    size -= 2;
  }
  ctx.font = `400 ${size}px ${DISPLAY}`;
  return size;
}

export function createLabelTexture(flavor: Flavor) {
  const W = 3072;
  const H = 672;
  const { canvas, ctx } = makeCanvas(W, H);
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const seed = Number(flavor.number) * 977 + 31;
  const rng = mulberry32(seed);

  // Base paper-black with a fine printed grain.
  ctx.fillStyle = "#0b0a09";
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 11000; i += 1) {
    const size = rng() * 2.2 + 0.4;
    ctx.fillStyle =
      i % 4 === 0 ? "rgba(255, 122, 26, 0.09)" : "rgba(243, 233, 210, 0.055)";
    ctx.fillRect(rng() * W, rng() * H, size, size);
  }

  // Top and bottom trim.
  ctx.fillStyle = flavor.accent;
  ctx.fillRect(0, 0, W, 9);
  ctx.fillRect(0, H - 9, W, 9);

  // Soft vignette so the wrap feels cylindrical.
  const shade = ctx.createLinearGradient(0, 0, W, 0);
  shade.addColorStop(0, "rgba(0,0,0,0.6)");
  shade.addColorStop(0.13, "rgba(0,0,0,0)");
  shade.addColorStop(0.87, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.6)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, W, H);

  // ---------------- FRONT PANEL (centre of wrap) ----------------
  const cx = W / 2;

  ctx.fillStyle = "rgba(243, 233, 210, 0.72)";
  ctx.font = `700 24px ${BODY}`;
  drawTracked(ctx, `SMALL BATCH  —  NO. ${flavor.number}`, 1022, 74, 5.5, "left");
  drawTracked(ctx, "BROOKLYN, NY  ·  EST. 2019", 2050, 74, 5.5, "right");

  // Brand.
  ctx.fillStyle = "#f3e9d2";
  ctx.font = `400 190px ${DISPLAY}`;
  drawTracked(ctx, "BRASA", cx, 238, 12, "center");

  // Accent tagline with hairlines.
  ctx.fillStyle = flavor.accent;
  ctx.font = `700 22px ${BODY}`;
  drawTracked(ctx, "FIRE-KISSED HOT SAUCE", cx, 276, 8, "center");
  ctx.fillStyle = "rgba(243, 233, 210, 0.32)";
  ctx.fillRect(1040, 268, 250, 2);
  ctx.fillRect(1782, 268, 250, 2);

  // Flavor stack.
  ctx.fillStyle = "rgba(243, 233, 210, 0.9)";
  ctx.font = `400 54px ${DISPLAY}`;
  drawTracked(ctx, flavor.label[0], cx, 332, 9, "center");

  ctx.fillStyle = flavor.accent;
  ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  fitDisplay(ctx, flavor.label[1], 1010, 142, 72, 4);
  drawTracked(ctx, flavor.label[1], cx, 464, 4, "center");
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  ctx.fillStyle = "#f3e9d2";
  ctx.font = `800 33px ${BODY}`;
  drawTracked(ctx, flavor.label[2], cx, 526, 8, "center");

  // Bottom details.
  ctx.fillStyle = "rgba(243, 233, 210, 0.25)";
  ctx.fillRect(1022, 560, 1028, 2);

  ctx.fillStyle = "rgba(243, 233, 210, 0.78)";
  ctx.font = `700 21px ${BODY}`;
  drawTracked(ctx, "9.5 FL OZ  /  270 ML", 1022, 616, 4.5, "left");
  drawTracked(ctx, `${flavor.heat}/5 HEAT`, 2050, 616, 4.5, "right");

  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.arc(1818 + i * 24, 608, 8, 0, Math.PI * 2);
    if (i < flavor.heat) {
      ctx.fillStyle = flavor.accent;
      ctx.fill();
    } else {
      ctx.strokeStyle = "rgba(243, 233, 210, 0.35)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // Front framing bars.
  ctx.fillStyle = flavor.accent;
  ctx.fillRect(972, 112, 7, 448);
  ctx.fillRect(2093, 112, 7, 448);

  // ---------------- LEFT PANEL (ritual) ----------------
  ctx.fillStyle = flavor.accent;
  ctx.font = `700 27px ${BODY}`;
  drawTracked(ctx, "THE RITUAL", 130, 118, 8, "left");

  ctx.fillStyle = "#f3e9d2";
  ctx.font = `400 82px ${DISPLAY}`;
  drawTracked(ctx, "SHAKE HARD.", 130, 222, 3, "left");
  drawTracked(ctx, "POUR BOLD.", 130, 310, 3, "left");
  drawTracked(ctx, "NEVER", 130, 398, 3, "left");
  ctx.fillStyle = flavor.accent;
  drawTracked(ctx, "BLEND IN.", 130, 486, 3, "left");

  ctx.fillStyle = "rgba(243, 233, 210, 0.25)";
  ctx.fillRect(130, 524, 720, 2);
  ctx.fillStyle = "rgba(243, 233, 210, 0.66)";
  ctx.font = `500 23px ${BODY}`;
  ctx.fillText("Refrigerate after opening. Use within 6 months.", 130, 570);
  ctx.fillStyle = flavor.accent;
  ctx.font = `700 21px ${BODY}`;
  drawTracked(ctx, "MADE WITH FIRE IN BROOKLYN", 130, 618, 4.5, "left");

  // ---------------- RIGHT PANEL (tasting notes) ----------------
  ctx.fillStyle = flavor.accent;
  ctx.font = `700 27px ${BODY}`;
  drawTracked(ctx, "TASTES LIKE", 2170, 118, 8, "left");

  flavor.notes.forEach((note, index) => {
    const y = 214 + index * 76;
    ctx.fillStyle = flavor.accent;
    ctx.font = `700 22px ${BODY}`;
    drawTracked(ctx, `0${index + 1}`, 2170, y, 2, "left");
    ctx.fillStyle = "#f3e9d2";
    ctx.font = `400 66px ${DISPLAY}`;
    drawTracked(ctx, note.toUpperCase(), 2238, y, 3, "left");
  });

  ctx.fillStyle = "rgba(243, 233, 210, 0.25)";
  ctx.fillRect(2170, 510, 770, 2);

  // Faux barcode.
  const barRng = mulberry32(seed + 404);
  let barX = 2170;
  ctx.fillStyle = "rgba(243, 233, 210, 0.82)";
  while (barX < 2490) {
    const barW = 2 + Math.floor(barRng() * 5) * 1.5;
    const gap = 2 + Math.floor(barRng() * 3) * 1.2;
    ctx.fillRect(barX, 540, barW, 62);
    barX += barW + gap;
  }

  ctx.fillStyle = "rgba(243, 233, 210, 0.62)";
  ctx.font = `700 20px ${BODY}`;
  drawTracked(ctx, `BATCH 0${flavor.number} / 2026`, 2530, 574, 4, "left");
  drawTracked(ctx, "SMALL BATCH · HAND BOTTLED", 2170, 630, 4, "left");

  // Tick marks near the back seam.
  ctx.fillStyle = "rgba(255, 122, 26, 0.35)";
  for (let y = 30; y < H - 30; y += 22) {
    ctx.fillRect(36, y, 18, 2);
    ctx.fillRect(W - 54, y, 18, 2);
  }

  const texture = toTexture(canvas, 8);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function createSauceTexture() {
  const W = 1024;
  const H = 512;
  const { canvas, ctx } = makeCanvas(W, H);
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = "#d2d2d2";
  ctx.fillRect(0, 0, W, H);

  const rng = mulberry32(4821);

  // Swirls of lighter / darker puree.
  for (let i = 0; i < 70; i += 1) {
    const x = rng() * W;
    const y = rng() * H;
    const radius = 40 + rng() * 150;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rng() * Math.PI);
    ctx.scale(1, 0.32 + rng() * 0.5);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    const light = rng() > 0.45;
    gradient.addColorStop(0, light ? "rgba(255,255,255,0.2)" : "rgba(40,30,25,0.22)");
    gradient.addColorStop(1, "rgba(180,180,180,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Pulp, seeds and spice flecks.
  for (let i = 0; i < 5200; i += 1) {
    const light = rng() > 0.55;
    ctx.fillStyle = light
      ? `rgba(255, 255, 255, ${0.08 + rng() * 0.22})`
      : `rgba(35, 24, 18, ${0.08 + rng() * 0.26})`;
    const r = 0.5 + rng() * 2.1;
    ctx.beginPath();
    ctx.ellipse(rng() * W, rng() * H, r, r * (0.5 + rng()), rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle vertical depth: deeper near the base.
  const depth = ctx.createLinearGradient(0, 0, 0, H);
  depth.addColorStop(0, "rgba(255,255,255,0.1)");
  depth.addColorStop(0.5, "rgba(255,255,255,0)");
  depth.addColorStop(1, "rgba(0,0,0,0.26)");
  ctx.fillStyle = depth;
  ctx.fillRect(0, 0, W, H);

  const texture = toTexture(canvas, 8);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function createHaloTexture() {
  const { canvas, ctx } = makeCanvas(512, 512);
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = "#ff4d0a";
  ctx.fillRect(0, 0, 512, 512);

  const gradient = ctx.createRadialGradient(256, 256, 10, 256, 256, 256);
  gradient.addColorStop(0, "#ff8126");
  gradient.addColorStop(0.38, "#ff6416");
  gradient.addColorStop(0.72, "#ff5110");
  gradient.addColorStop(1, "#ff4d0a");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);

  return toTexture(canvas, 2);
}

export function createShadowTexture() {
  const { canvas, ctx } = makeCanvas(512, 256);
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.clearRect(0, 0, 512, 256);
  const gradient = ctx.createRadialGradient(256, 128, 8, 256, 128, 250);
  gradient.addColorStop(0, "rgba(30, 8, 0, 0.82)");
  gradient.addColorStop(0.38, "rgba(38, 10, 0, 0.55)");
  gradient.addColorStop(0.72, "rgba(45, 12, 0, 0.16)");
  gradient.addColorStop(1, "rgba(45, 12, 0, 0)");
  ctx.save();
  ctx.translate(256, 128);
  ctx.scale(1, 0.5);
  ctx.translate(-256, -128);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, -128, 512, 512);
  ctx.restore();

  const texture = toTexture(canvas, 2);
  return texture;
}

export function createMonogramTexture(accent: string) {
  const { canvas, ctx } = makeCanvas(512, 512);
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.clearRect(0, 0, 512, 512);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(256, 256, 202, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(243, 233, 210, 0.4)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 256, 176, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `400 280px ${DISPLAY}`;
  ctx.fillText("B", 256, 272);

  const texture = toTexture(canvas, 8);
  return texture;
}
