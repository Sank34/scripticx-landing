import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  createCanvas,
  GlobalFonts,
  loadImage,
  Path2D,
  type SKRSContext2D,
} from "@napi-rs/canvas";
import { homeHero } from "@/config/home-hero";
import { pencilLine } from "@/components/marketing/PencilMark";
import { glyphPixels, motif } from "@/lib/bracket-glyphs";
import colors from "@/public/brand/colors.json";

export const runtime = "nodejs";

const fonts = join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans");
GlobalFonts.registerFromPath(join(fonts, "Geist-Black.ttf"), "CardHeading");
GlobalFonts.registerFromPath(join(fonts, "Geist-Regular.ttf"), "CardBody");

const artwork = new Map([
  ["development", "mascots/robotrix-builder"],
  ["platform", "mascots/spacewalk"],
  ["education", "mascots/mousey-school"],
  ["events", "workshop-rover"],
  ["labs", "labs"],
  ["knowledge", "knowledge"],
  ["docs", "knowledge"],
  ["legal", "knowledge"],
  ["trust", "knowledge"],
  ["blog", "blog"],
  ["contact", "paper-flight"],
  ["careers", "mascots/robotrix-repair"],
  ["partners", "robotrix-delivery"],
  ["verify", "credential"],
  ["members", "mousey-heart"],
  ["brand-kit", "mascots/mousey-astronaut"],
]);

// Only local artwork from the fixed catalog is ever decoded.
async function vector(name: string) {
  const svg = await readFile(
    join(process.cwd(), "public", name + ".svg"),
    "utf8",
  );
  const source = svg.replace(/<svg[^>]*>/, (tag) => {
    const [, w, h] = tag.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) ?? [];
    if (!w || !h) return tag;
    return tag
      .replace(/ (width|height)="[^"]*"/g, "")
      .replace(
        "<svg",
        `<svg width="${Number(w) * 2}" height="${Number(h) * 2}"`,
      );
  });
  return loadImage(Buffer.from(source));
}

function clean(value: string | null, fallback: string) {
  return (
    value
      ?.replace(/[\p{Cc}\p{Cf}\s]+/gu, " ")
      .trim()
      .normalize("NFC") || fallback
  );
}

function wrap(
  ctx: SKRSContext2D,
  text: string,
  width: number,
  maxLines: number,
) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? line + " " + word : word;
    if (ctx.measureText(next).width <= width) {
      line = next;
    } else {
      if (line) lines.push(line);
      if (lines.length === maxLines || ctx.measureText(word).width > width)
        return null;
      line = word;
    }
  }
  return [...lines, line];
}

function fit(
  ctx: SKRSContext2D,
  text: string,
  width: number,
  heading: boolean,
) {
  const min = heading ? 42 : 23;
  for (let size = heading ? 84 : 27; size >= min; size -= 2) {
    ctx.font = heading ? `900 ${size}px CardHeading` : `${size}px CardBody`;
    ctx.letterSpacing = heading ? `${-size * 0.035}px` : "0px";
    const count = heading ? Math.min(4, Math.floor(180 / size)) : 3;
    const lines = wrap(ctx, text, width, count);
    if (!lines) continue;
    // Keep a short last line from becoming a single orphaned word.
    if (
      lines.length > 1 &&
      ctx.measureText(lines[lines.length - 1]).width < width * 0.55
    ) {
      for (const ratio of [0.8, 0.9]) {
        const balanced = wrap(ctx, text, width * ratio, lines.length);
        if (balanced) return { size, lines: balanced };
      }
    }
    return { size, lines };
  }
  const chars = Array.from(text);
  while (chars.length) {
    chars.pop();
    const lines = wrap(
      ctx,
      chars.join("").trimEnd() + "…",
      width,
      heading ? 4 : 3,
    );
    if (lines) return { size: min, lines };
  }
  return { size: min, lines: ["…"] };
}

function background(ctx: SKRSContext2D, edge: number) {
  ctx.fillStyle = colors.Paper;
  ctx.fillRect(0, 0, 1200, 630);
  for (let col = 0; col < 42; col++) {
    for (let row = 0; row < 12; row++) {
      const x = col * 30 - 6;
      const y = row * 34 + Math.sin(col / 6) * 43 - 82;
      const fade = Math.max(0, Math.min(1, (x - 490) / 530, 1.3 - y / 300));
      ctx.fillStyle = `rgba(30,119,82,${0.14 * fade})`;
      for (const [dx, dy] of glyphPixels[
        motif[(col + 2 * row) % motif.length]
      ]) {
        ctx.fillRect(x + dx * 4, Math.round(y) + dy * 4, 4, 4);
      }
    }
  }
  ctx.fillStyle = "#0a1512";
  ctx.fillRect(0, edge, 1200, 630 - edge);
  ctx.fillStyle = "#1a2925";
  for (let i = 0; i < 1200; i += 54) ctx.fillRect(i, edge, 1, 630 - edge);
  for (let i = edge; i < 630; i += 54) ctx.fillRect(0, i, 1200, 1);
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const section = params.get("path")?.split("/").filter(Boolean)[0] ?? "";
  const art = artwork.get(section);
  const title = clean(
    params.get("title"),
    `${homeHero.en.titleStart} ${homeHero.en.titleEnd}`,
  ).slice(0, 180);
  const intro = clean(
    params.get("description"),
    section ? "" : homeHero.en.intro,
  ).slice(0, 240);
  const [logo, illustration, mark] = await Promise.all([
    vector("logo-text"),
    vector("brand/" + (art ?? "mascots/footer")),
    vector("logoSCX"),
  ]);
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext("2d");
  const edge = art ? 406 : 376;
  background(ctx, edge);
  ctx.drawImage(logo, 69, 55, 242, 49);

  const { size, lines } = fit(ctx, title, 590, true);
  const baseline =
    (edge + 104) / 2 + size * (0.29 + (lines.length - 1) * 0.525);
  ctx.fillStyle = colors.Ink;
  lines.forEach((line, i) =>
    ctx.fillText(line, 68, baseline - (lines.length - 1 - i) * size * 1.05),
  );
  const last = lines[lines.length - 1];
  const prefix = last.slice(0, last.lastIndexOf(" ") + 1);
  const start = ctx.measureText(prefix).width;
  ctx.save();
  const descent = ctx.measureText(
    last.slice(prefix.length),
  ).actualBoundingBoxDescent;
  ctx.translate(68 + start, baseline + Math.max(size * 0.12, descent + 3));
  ctx.scale((ctx.measureText(last).width - start) / 310, size / 70);
  ctx.lineCap = "round";
  ctx.strokeStyle = colors.Mint;
  ctx.lineWidth = 6;
  ctx.stroke(new Path2D(pencilLine));
  ctx.restore();

  if (intro) {
    const description = fit(ctx, intro, art ? 607 : 640, false);
    ctx.fillStyle = colors.Mist;
    description.lines.forEach((line, i) =>
      ctx.fillText(line, 72, edge + 58 + i * description.size * 1.32),
    );
  }
  ctx.font = "25px CardBody";
  ctx.letterSpacing = "0px";
  ctx.fillStyle = colors.Leaf;
  ctx.fillText("scripticx.org", 72, 577);

  if (art) {
    const scale = Math.min(455 / illustration.width, 415 / illustration.height);
    const w = illustration.width * scale,
      h = illustration.height * scale;
    ctx.drawImage(illustration, 925 - w / 2, edge - h * 0.85, w, h);
  } else {
    ctx.drawImage(illustration, 681, 181, 445, 445);
    ctx.translate(824, 483);
    ctx.rotate(-0.12);
    ctx.fillStyle = colors.Leaf;
    ctx.fill(
      new Path2D(
        "M-28 -29H28Q38 -29 38 -19V19Q38 29 28 29H-28Q-38 29 -38 19V-19Q-38 -29 -28 -29",
      ),
    );
    ctx.drawImage(mark, -23, -16, 46, 32);
  }

  return new Response(new Uint8Array(await canvas.encode("png")), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
