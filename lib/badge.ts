// Draws the lanyard ID-card artwork (front, back, strap) on a 2D canvas at
// runtime, so it always reflects data/resume.ts and uses the site's own
// webfonts. The result is handed to <Lanyard /> as data URLs.
import { availability, highlights, profile } from "@/data/resume";

// Card face size used by the Lanyard component (portrait, 1.6 × 2.25).
const W = 1024;
const H = 1440;

const NAVY = "#0b1220";
const NAVY_2 = "#121c2e";
const TEAL = "#2dd4bf";
const TEAL_DEEP = "#0f766e";
const SLATE = "#94a3b8";
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

export type BadgeImages = { front: string; back: string; strap: string };

/** Resolve the hashed next/font family behind a Tailwind font utility. */
function fontFamilyOf(className: string, fallback: string) {
  const probe = document.createElement("span");
  probe.className = className;
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  document.body.appendChild(probe);
  const family = getComputedStyle(probe).fontFamily || fallback;
  probe.remove();
  return family;
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number, align: "left" | "right" | "center" = "left") {
  // Canvas letterSpacing isn't universally supported; draw glyph by glyph.
  const chars = [...text];
  const width = chars.reduce((sum, c) => sum + ctx.measureText(c).width, 0) + spacing * (chars.length - 1);
  let cursor = align === "left" ? x : align === "right" ? x - width : x - width / 2;
  const prev = ctx.textAlign;
  ctx.textAlign = "left";
  for (const c of chars) {
    ctx.fillText(c, cursor, y);
    cursor += ctx.measureText(c).width + spacing;
  }
  ctx.textAlign = prev;
}

function paintBackdrop(ctx: CanvasRenderingContext2D, glowX: number, glowY: number) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, NAVY_2);
  bg.addColorStop(1, NAVY);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, 560);
  glow.addColorStop(0, "rgba(45, 212, 191, 0.28)");
  glow.addColorStop(1, "rgba(45, 212, 191, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // dotted grid, echoing the site's background
  ctx.fillStyle = "rgba(148, 163, 184, 0.10)";
  for (let y = 24; y < H; y += 32) {
    for (let x = 24; x < W; x += 32) ctx.fillRect(x, y, 2, 2);
  }
}

function paintFront(ctx: CanvasRenderingContext2D, photo: HTMLImageElement | null, display: string, sans: string) {
  paintBackdrop(ctx, W / 2, 520);
  ctx.textBaseline = "alphabetic";

  // header row (kept clear of the clip slot at the top centre)
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 44px ${display}`;
  ctx.textAlign = "left";
  ctx.fillText("Akmal", 72, 186);
  const akW = ctx.measureText("Akmal").width;
  ctx.fillStyle = TEAL;
  ctx.fillText(".", 72 + akW, 186);

  ctx.fillStyle = SLATE;
  ctx.font = `500 24px ${MONO}`;
  spaced(ctx, "PORTFOLIO", W - 72, 182, 5, "right");

  // photo panel
  const px = 72;
  const py = 224;
  const pw = W - 144;
  const ph = 680;
  ctx.save();
  roundRect(ctx, px, py, pw, ph, 44);
  const panel = ctx.createLinearGradient(0, py, 0, py + ph);
  panel.addColorStop(0, "rgba(45, 212, 191, 0.34)");
  panel.addColorStop(0.55, "rgba(15, 118, 110, 0.22)");
  panel.addColorStop(1, "rgba(18, 28, 46, 0.9)");
  ctx.fillStyle = panel;
  ctx.fill();
  ctx.clip();
  if (photo) {
    // Head-and-shoulders crop: the photo is a little wider than the panel and
    // overflows the bottom, so the face takes up as much of the card as possible.
    const w = pw + 40;
    const h = (photo.height / photo.width) * w;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(photo, W / 2 - w / 2, py + 22, w, h);
  }
  ctx.restore();
  ctx.save();
  roundRect(ctx, px, py, pw, ph, 44);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // name + role
  const [first, ...rest] = profile.name.split(" ");
  const line1 = `${first} ${rest[0] ?? ""}`.trim(); // "Akmal Hakimi"
  const line2 = rest.slice(1).join(" "); // "Bin Abd Rashid"
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 92px ${display}`;
  ctx.fillText(line1, W / 2, 1010);
  if (line2) {
    ctx.fillStyle = SLATE;
    ctx.font = `400 36px ${sans}`;
    ctx.fillText(line2, W / 2, 1062);
  }
  ctx.fillStyle = TEAL;
  ctx.font = `600 34px ${sans}`;
  ctx.fillText(profile.role, W / 2, 1126);

  // divider
  ctx.fillStyle = "rgba(148, 163, 184, 0.2)";
  ctx.fillRect(72, 1170, W - 144, 2);

  // stats (first three hero highlights)
  const stats = highlights.slice(0, 3).map((h) => ({
    value: h.text ?? `${h.prefix ?? ""}${h.to ?? ""}${h.suffix ?? ""}`,
    label: h.label.replace("International", "Intl.").replace(" Semesters", "").toUpperCase(),
  }));
  const col = (W - 144) / stats.length;
  stats.forEach((s, i) => {
    const cx = 72 + col * i + col / 2;
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = `600 54px ${display}`;
    ctx.fillText(s.value, cx, 1252);
    ctx.fillStyle = SLATE;
    ctx.font = `500 18px ${MONO}`;
    spaced(ctx, s.label, cx, 1290, 2, "center");
  });

  // bottom band
  const band = ctx.createLinearGradient(0, 0, W, 0);
  band.addColorStop(0, TEAL_DEEP);
  band.addColorStop(1, TEAL);
  ctx.fillStyle = band;
  ctx.fillRect(0, 1344, W, H - 1344);
  ctx.fillStyle = NAVY;
  ctx.font = `600 26px ${MONO}`;
  spaced(ctx, profile.socials.github.replace(/^https?:\/\//, ""), W / 2, 1402, 2, "center");
}

function paintBack(ctx: CanvasRenderingContext2D, display: string, sans: string) {
  paintBackdrop(ctx, W / 2, 640);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  ctx.font = `600 150px ${display}`;
  const word = "Akmal";
  const ww = ctx.measureText(word).width;
  const dotW = ctx.measureText(".").width;
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(word, W / 2 - (ww + dotW) / 2, 560);
  ctx.fillStyle = TEAL;
  ctx.fillText(".", W / 2 - (ww + dotW) / 2 + ww, 560);

  ctx.textAlign = "center";
  ctx.fillStyle = SLATE;
  ctx.font = `400 36px ${sans}`;
  ctx.fillText(availability.badge, W / 2, 640);
  ctx.fillText(availability.short, W / 2, 690);

  ctx.fillStyle = "rgba(148, 163, 184, 0.2)";
  ctx.fillRect(160, 770, W - 320, 2);

  const rows = [
    profile.email,
    profile.socials.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    profile.socials.github.replace(/^https?:\/\//, ""),
    profile.location,
  ];
  ctx.font = `500 30px ${MONO}`;
  rows.forEach((row, i) => {
    ctx.fillStyle = i === 0 ? TEAL : "#e2e8f0";
    ctx.fillText(row, W / 2, 860 + i * 66);
  });

  const band = ctx.createLinearGradient(0, 0, W, 0);
  band.addColorStop(0, TEAL);
  band.addColorStop(1, TEAL_DEEP);
  ctx.fillStyle = band;
  ctx.fillRect(0, 1344, W, H - 1344);
  ctx.fillStyle = NAVY;
  ctx.font = `600 24px ${MONO}`;
  spaced(ctx, "TAP TO FLIP · DRAG TO SWING", W / 2, 1400, 3, "center");
}

// Lossless PNG as an object URL: no JPEG artefacts on the photo and no large
// base64 strings.
function toUrl(canvas: HTMLCanvasElement) {
  return new Promise<string>((resolve) => {
    canvas.toBlob((blob) => {
      resolve(blob ? URL.createObjectURL(blob) : canvas.toDataURL("image/png"));
    }, "image/png");
  });
}

function paintStrap(sans: string) {
  // One tile of the strap; the Lanyard repeats it along the band's length.
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = TEAL_DEEP;
  ctx.fillRect(0, 14, canvas.width, 6);
  ctx.fillRect(0, canvas.height - 20, canvas.width, 6);
  ctx.fillStyle = TEAL;
  ctx.font = `700 64px ${sans}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  const label = `${profile.shortName.toUpperCase()}  ✦`;
  ctx.fillText(label, canvas.width / 4, canvas.height / 2 + 2);
  ctx.fillText(label, (canvas.width * 3) / 4, canvas.height / 2 + 2);
  return toUrl(canvas);
}

let cached: Promise<BadgeImages> | null = null;

export function buildBadgeImages(photoSrc: string): Promise<BadgeImages> {
  if (cached) return cached;
  cached = (async () => {
    const display = fontFamilyOf("font-display", "Georgia, serif");
    const sans = fontFamilyOf("font-sans", "system-ui, sans-serif");
    await Promise.all([
      document.fonts?.load(`600 92px ${display}`),
      document.fonts?.load(`600 34px ${sans}`),
      document.fonts?.load(`700 64px ${sans}`),
    ]).catch(() => undefined);
    const photo = await loadImage(photoSrc);

    const makeFace = () => {
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      return c;
    };
    const frontCanvas = makeFace();
    paintFront(frontCanvas.getContext("2d")!, photo, display, sans);
    const backCanvas = makeFace();
    paintBack(backCanvas.getContext("2d")!, display, sans);

    const [front, back, strap] = await Promise.all([
      toUrl(frontCanvas),
      toUrl(backCanvas),
      paintStrap(sans),
    ]);
    return { front, back, strap };
  })();
  cached.catch(() => {
    cached = null;
  });
  return cached;
}
