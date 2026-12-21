// Run with node scripts/mascots/export.mjs from the repository root.
import { mkdir, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import { pens, ink, mint, milk, honey } from "./ink.mjs";
import { astronaut, sleeping, pumpkin, school } from "./mousey.mjs";
import { builder, repair, winter, skate } from "./robotrix.mjs";

const art = {
  "mousey-astronaut": astronaut,
  "robotrix-builder": builder,
  "mousey-sleep": sleeping,
  "robotrix-repair": repair,
  "mousey-halloween": pumpkin,
  "robotrix-christmas": winter,
  "mousey-school": school,
  "robotrix-skate": skate,
};
const dir = "public/brand/mascots";
await mkdir(dir, { recursive: true });

function svg(content, w=400, h=400) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke-linejoin="round" stroke-linecap="round">${content}</svg>\n`;
}

async function png(source, path, width) {
  await sharp(Buffer.from(source), { density: 288 }).resize({width}).png({ compressionLevel: 9 }).toFile(path);
}

const stickers = [];
for (const [name, draw] of Object.entries(art)) {
  const clean = draw(pens());
  await writeFile(`${dir}/${name}.svg`, svg(clean));
  await png(svg(draw(pens(true)) + clean), `${dir}/${name}.png`, 1200);
  stickers.push(name + ".svg", name + ".png");
}

// Mousey's flight path and Robotrix's cable share the same orbit in the
// page header and the two wallpaper compositions.
const {g, p, l, e, dot, glint} = pens();
const path = "M99 380C231 412 533 293 669 182S609 43 341 152C162 225-38 347 99 380Z";
const cheese = p("M-36 19-30-10 5-35 42-9 40 22Z",honey,5) +
  p("M-29-9 42-9 39 21-35 19Z","#ffac46",4) +
  dot(-16,3,6,honey) + dot(15,9,7,honey) + e(1,-19,7,4,"#e39732");
const orbit = l(path, "#408672",2);
const pair = g(570,90,18,.73,repair(pens()))
  + g(120,49,6,.99,astronaut(pens()))
  + glint(130,185,.95,mint) + glint(628,76,1.3,milk) + glint(512,337,1.25,honey)
  + glint(455,75,.8,mint) + glint(713,357,.85,mint)
  + l("M545 98l-19-20m32 10-3-18m-20 45-23-8",mint,5);
const scene = g(10,12,0,.94,orbit + g(99,380,-14,.85,cheese) + pair);
const satellite = `<style>
  #satellite {transform:translate(99px,380px)}
  @media (prefers-reduced-motion: no-preference) {
    @supports (offset-path: path("M0 0L1 1")) {
      #satellite {transform:none;offset-path:path("${path}");animation:orbit 28s linear infinite}
      @keyframes orbit {to {offset-distance:100%}}
    }
  }
</style><g id="satellite">${g(0,0,-14,.85,cheese)}</g>`;
await writeFile(dir + "/spacewalk.svg", svg(g(10,12,0,.94,orbit + satellite + pair),800,465));

async function wallpaper(phone) {
  const w = phone ? 720 : 1920;
  const h = phone ? 1560 : 1080;
  let seed = 1342;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const stars = Array.from({length:phone ? 410 : 700}, () => {
    const x = Math.round(random()*w), y = Math.round(random()*h);
    return random() < .05 ? glint(x,y,.2+random()*.43,mint)
      : dot(x,y,.6+random()*1.7,random() < .3 ? milk : "#519282");
  }).join("");
  const surface = g(w/2,h-135,-6,1,
    p("M-1100 47Q0-273 1100 47V420H-1100Z",mint,7)
    + p("M-1100 65Q0-248 1100 65V420H-1100Z","#1c846e",4)
    + p("M-1080 80Q-790-15-546 10C-316 40-57-122 185-30S670-77 1080 125V420H-1080Z","#136054",3)
    + [[-640,106,122],[-415,15,53],[-170,90,95],[6,-75,32],[114,17,62],[336,138,150],[552,-26,45],[750,94,83]]
      .map(([x,y,r])=>e(x,y,r,r*.23,"#51cda0",4)+e(x,y+3,r*.87,r*.16,"#103f36")).join(""));
  const flight = phone
    ? l("M103 1061C-159 891 518 384 624 516S290 1270 112 1065Z", "#408672",3)
      + g(304,782,9,1,repair(pens()))
      + g(56,355,5,1.23,astronaut(pens()))
      + g(131,1074,14,1.15,cheese) + glint(514,486,1.4,mint) + glint(267,946,1.3,honey)
    : g(458,114,0,1.35,scene);
  const sky = p(`M0 0H${w}V${h}H0Z`,ink,0) + stars + surface + flight;
  await png(svg(sky,w,h), dir + (phone ? "/orbit-phone.png" : "/orbit-desktop.png"),w*2);
}
await wallpaper(false);
await wallpaper(true);

// Assemble fresh archives so retiring a drawing can't leave stale entries.
function zip(files) {
  return execFileSync("zip", ["-q", "-X", "-", ...files], {cwd: "public", maxBuffer: 32*1024*1024});
}
const pack = stickers.map(file => "brand/mascots/" + file);
await writeFile(dir + "/scripticx-stickers.zip", zip(pack));
const identity = execFileSync("zip", ["-q", "-X", "-j", "-", "logo-text.svg", "logoSCX.svg",
  "brand/mascota-robotel.png", "brand/mascota-soricel.png", "brand/colors.json"], {cwd:"public",maxBuffer: 8*1024*1024});
await writeFile("public/brand/scripticx-brand-kit.zip", identity);
execFileSync("zip", ["-q", "-X", "brand/scripticx-brand-kit.zip", ...pack,
  "brand/mascots/orbit-phone.png", "brand/mascots/orbit-desktop.png"], {cwd:"public"});
