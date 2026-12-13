import { mkdir, readFile, writeFile } from "node:fs/promises";
import d3 from "d3";

// Project the Hipparcos catalog once. Only the star field ships to the browser.
const source = "node_modules/d3-celestial/";
const [catalog, license] = await Promise.all([
  readFile(source + "data/stars.8.json", "utf8"),
  readFile(source + "LICENSE", "utf8"),
]);
const width = 1600;
const height = 900;
const project = d3.geo.stereographic().rotate([-44, -53, 12]).scale(1490).translate([width / 2, height / 2]);
const dust = new Map();
const header = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">`,
  `<!-- D3-Celestial, https://github.com/ofrohn/d3-celestial\n${license} -->`,
  '<defs><radialGradient id="halo"><stop stop-color="#f2ffff" stop-opacity=".85"/><stop offset=".23" stop-color="#abfddd" stop-opacity=".26"/><stop offset="1" stop-color="#c1ebff" stop-opacity="0"/></radialGradient></defs>',
].join("\n");
const layers = { far: [], middle: [], near: [] };

for (const { properties: { mag, bv }, geometry } of JSON.parse(catalog).features) {
  if (mag > 7.1) continue;
  const [ra, dec] = project(geometry.coordinates);
  const x = Math.round((width - ra) * 10) / 10;
  const y = Math.round(dec * 10) / 10;
  if (x < 0 || y < 0 || x > width || y > height) continue;
  if (mag > 3.2) {
    const bucket = Math.floor(mag);
    dust.set(bucket, (dust.get(bucket) ?? "") + `M${x},${y}h.01`);
    continue;
  }
  const r = Math.round((2.85 - mag * .45) * 10) / 10;
  const color = bv > 1 ? "#ffe2bf" : bv < .25 ? "#cfedff" : "#fcfffa";
  layers.near.push(`<g transform="translate(${x} ${y})"><circle r="${r * 5}" fill="url(#halo)"/><circle r="${r}" fill="${color}"/></g>`);
}

// Group the faint stars by magnitude to avoid thousands of individual elements.
for (const [mag, path] of dust) {
  const layer = mag >= 6 ? layers.far : layers.middle;
  layer.push(`<path stroke="#deefff" stroke-opacity="${(9 - mag) * .13}" stroke-width="${(11 - mag) * .26}" stroke-linecap="round" d="${path}"/>`);
}
await mkdir("public/sky", { recursive: true });
for (const [name, stars] of Object.entries(layers)) {
  await writeFile(`public/sky/${name}.svg`, [header, ...stars, "</svg>"].join("\n"));
}
