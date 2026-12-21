import { readFileSync } from "node:fs";

// The same ink drawing is rendered twice for print. The lower pass expands
// each stroke in white to make a cut line without raster filters.
export const ink = "#101d1c", milk = "#fffdf3", mint = "#79efbd", jade = "#21ad88",
  shell = "#c4d6ce", grey = "#b9b9b4", honey = "#ffd262", coral = "#ff8765";

// Use the original outlines in standalone SVGs, including offline downloads.
const symbol = readFileSync(new URL("../../public/logoSCX.svg", import.meta.url), "utf8");
const outlines = Array.from(symbol.matchAll(/<path d="([^"]+)"/g), match => match[1]);
if (outlines.length !== 2) throw new Error("Check the two paths in logoSCX.svg");

export function pens(cut = false) {
  function paint(fill, width, stroke) {
    return `fill="${fill}" stroke="${cut ? "white" : stroke}" stroke-width="${width + (cut ? 19 : 0)}"`;
  }
  const p = (d, fill = "none", w = 6, color = ink) =>
    `<path d="${d}" ${paint(fill, w, color)}/>`;
  const f = (d, fill) => p(d, fill, 0, "none");
  const l = (d, color = ink, w = 4) => p(d, "none", w, color);
  const e = (x, y, rx, ry, fill, w = 0, color = ink) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${paint(fill,w,color)}/>`;
  const dot = (x, y, r, color = ink) => e(x,y,r,r,color);
  const g = (x, y, angle, scale, content) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${content}</g>`;
  const glint = (x, y, scale = 1, color = honey) => g(x,y,6,scale,
    p("M0-24Q3-4 19 0Q3 3 0 23Q-4 4-19 0Q-3-4 0-24Z",color,4));
  const cross = (x, y, scale = 1, color = mint) => g(x,y,0,scale,
    '<g transform="translate(-24 -16.75)" stroke-linejoin="miter">' +
    outlines.map(d => p(d, color, 2)).join("") + "</g>");
  const paw = (x,y,angle,fill = grey) => g(x,y,angle,1,
    p("M-24-4C-27-33 20-34 25-8 31 26-21 26-24-4Z",fill,5) +
    l("M-6 15-7 7M5 15 4 9",ink,3));
  const hat = p("M-61-53Q-33-97-8-167Q20-118 58-54Q10-29-61-53Z",ink) +
    l("M-49-58Q-25-100-10-144M-45-52Q-3-39 40-51",mint,3) +
    f("M-6-150 41-65Q27-59 21-62Z","#273b36");
  function mouse(mood = "curious", withHat = true) {
    const eye = x => g(x,4,0,1,
      e(0,0,32,34,"#d4ffcb",5) + e(3,-6,24,26,"#071210") +
      dot(12,-16,5.6,milk) + dot(17,-6,2.4,milk));
    return p("M-57-52C-88-106-148-73-138-25Q-128 8-88 5C-78 102 80 95 87 4C155 10 151-80 104-81Q77-82 57-55Q0-84-57-52Z",grey) +
      f("M-84 6Q-68 81 42 46Q61 41 80 22Q27 109-65 49Q-83 32-84 6Z","#929c94") +
      p("M-83-16C-130-1-131-64-96-61Q-78-59-73-39M85-15C124-7 134-62 98-62Q83-60 76-42","#939e99",3) +
      l("M-74-43Q-90-21-87 5M76-42Q89-22 87 4M-75 21-112 14M-77 30-113 37M76 22 111 15M76 29 110 37",ink,4.5) +
      (mood === "sleep" ? l("M-65 4Q-43 30-16 7M15 7Q41 29 64 3",ink,7) + e(0,36,6,8,ink)
        : eye(-37) + (mood === "wink" ? l("M17 7Q38-16 60 5",ink,7) : eye(37)) +
          l("M-13 44Q0 51 15 42M14 39 17 45",ink,3.8)) +
      l("M-66 32l4-5m3 7 4-5m1 6 4-5M55 32l4-5m2 6 4-5","#ffb298",3.5) +
      (withHat ? hat : "");
  }
  function robot(mood = "happy", badge = cross(-8,68,.97)) {
    const eyes = {
      happy: "M-71 2-53-24-34 0M13 1 32-24 51 1",
      focused: "M-63-22-41-8-64 4M41-22 19-8 42 5",
      wink: "M-55-27V-1M45-24 21-9 45 4",
    };
    return p("M-82 76Q-84 99-74 104Q-22 114 66 105Q81 102 79 74Z",shell) +
      l("M-43 91v15m80-15v15",ink,3) +
      p("M-96-84Q2-104 87-84L113-65Q123 0 110 68L83 84-94 78Z","#99b8ad") +
      p("M-107-71Q-105-84-95-85Q-7-100 78-86Q92-84 93-68Q100-9 91 69Q90 82 78 85Q-8 95-94 81Q-105 79-107 65Q-115-2-107-71Z",milk) +
      f("M-103 52Q-6 90 89 43L87 69Q89 80 74 82Q-6 91-91 78Q-104 77-103 52Z","#e2e8dd") +
      p("M-88-57Q-88-68-77-68Q-6-77 61-68Q74-67 74-56L73 29Q73 43 60 44Q-7 50-78 43Q-90 42-90 29Z","#0b1919",5) +
      f("M-83-52Q-85-62-71-63L19-66-72 34Q-84 39-84 25Z","#1c302c") +
      l("M-80-32Q-83-58-69-58L-37-60",shell,3) +
      l(eyes[mood],"#acffd4",11) + badge +
      l("M-87 60h21m-19 7h15m173-116v11m1-1v6m-2 8v9",ink,3.4) +
      dot(55,64,5,jade) + dot(71,63,4,ink);
  }
  // An articulated tube with a dark outline and a narrow highlight.
  const tube = (d, width, color = shell) =>
    l(d,ink,width+11) + l(d,color,width) + l(d,milk,width*.37);
  return { p,f,l,e,dot,g,glint,cross,paw,mouse,robot,tube };
}
