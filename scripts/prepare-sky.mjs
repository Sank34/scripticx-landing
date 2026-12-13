import { mkdir, readFile, writeFile } from "node:fs/promises";
import d3 from "d3";

// Project the Hipparcos catalog once. The browser only needs the two sky charts.
const source = "node_modules/d3-celestial/";
const catalog = async name => JSON.parse(await readFile(source + "data/" + name + ".json", "utf8"));
const [{ features: stars }, { features: figures }, license] = await Promise.all([
  catalog("stars.8"), catalog("constellations.lines"), readFile(source + "LICENSE", "utf8"),
]);

function chart(width, height, rotation, scale, ids, limit, centerX = width / 2) {
  // Right ascension increases to the left when viewed from Earth.
  const projection = d3.geo.stereographic().rotate(rotation).scale(scale).translate([width - centerX, height / 2]);
  const project = coords => {
    const [x, y] = projection(coords);
    return [width - x, y].map(v => Math.round(v * 10) / 10);
  };
  const lines = figures.filter(f => ids.includes(f.id)).flatMap(f => f.geometry.coordinates);
  const members = new Set(lines.flat().map(point => project(point).join()));
  const svg = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">`,
    `<!-- D3-Celestial, https://github.com/ofrohn/d3-celestial\n${license} -->`,
    '<defs><radialGradient id="halo"><stop stop-color="white" stop-opacity=".85"/><stop offset=".22" stop-color="#b5ecff" stop-opacity=".36"/><stop offset="1" stop-color="#a8ccff" stop-opacity="0"/></radialGradient></defs>',
    `<path fill="none" stroke="#9cdace" stroke-opacity=".54" stroke-width="1" d="${lines.map(line => "M" + line.map(project).join("L")).join("")}"/>`];
  const dust = new Map();
  for (const { properties: { mag, bv }, geometry } of stars) {
    const [x, y] = project(geometry.coordinates);
    if (x < 0 || y < 0 || x > width || y > height) continue;
    const member = members.has([x, y].join());
    if (!member && mag > limit) continue;
    if (!member && mag > 3) {
      const bucket = Math.floor(mag);
      dust.set(bucket, (dust.get(bucket) ?? "") + `M${x},${y}h.01`);
      continue;
    }
    const r = Math.max(1.65, 3.9 - mag * .58);
    const color = bv > 1 ? "#ffcd96" : bv < .25 ? "#cfedff" : "#fcfffa";
    svg.push(`<g transform="translate(${x} ${y})"><circle r="${r * 5}" fill="url(#halo)"/>`);
    if (mag < 2) svg.push(`<path d="M-13 0L-1 -1 0 -16 1 -1 13 0 1 1 0 16 -1 1Z" fill="${color}" opacity=".72"/>`);
    svg.push(`<circle r="${r.toFixed(1)}" fill="${color}"/><circle r="${(r * .55).toFixed(1)}" fill="white"/></g>`);
  }
  for (const [mag, path] of dust) {
    svg.push(`<path stroke="#deefff" stroke-opacity="${(9 - mag) * .12}" stroke-width="${(11 - mag) * .27}" stroke-linecap="round" d="${path}"/>`);
  }
  return svg.join("\n") + "</svg>";
}

await mkdir("public/sky", { recursive: true });
await writeFile("public/sky/orion.svg", chart(1500, 900, [-83, -5, 23], 1530, ["Ori"], 7.6, 1050));
await writeFile("public/sky/north.svg", chart(1600, 800, [-44, -53, 12], 1490, ["Cas", "Per", "Aur", "And", "Tri"], 6.6));
