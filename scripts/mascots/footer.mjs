// Run from the project root with node scripts/mascots/footer.mjs.
import { writeFile } from "node:fs/promises";
import { pens, ink, milk, mint, jade } from "./ink.mjs";

const { p, l, g, glint, tube, paw, mouse, robot } = pens();
const wire = "#94b6ab";

// The edge of the desk sits at y=250. The cord ends at the top of the
// back-to-top key, centered at (217, 408) in the footer.
const cord = "M475 204C648 232 595 452 530 416C469 381 602 342 555 477C510 606 293 572 330 475C357 410 416 526 305 539C179 553 118 445 177 412Q191 405 217 408";
const cable = l(cord, ink, 12) + l(cord, wire, 8) + l(cord, ink, 4)
  + g(192,407,-7,1,
    p("M-12-7H6V7H-12Z", ink, 2, wire) + l("M-6-6V6M0-6V6",wire,1.6));

const legs = g(402,249,0,1,
  tube("M-46-8Q-28 33-61 80M28-8Q41 38 74 47",32)
  + l("M-56 12l31-5m-31 23 30 5m-35 12 27 9m-35 6 29 13M18 11l29-10M26 30 55 18M39 45l17-20M52 56l16-26",ink,3)
  + g(-61,86,24,1,
    p("M-19-16C-46-22-58 6-50 17Q-14 24 16 17L15-9Z",milk,5)
    + p("M-51 9Q-19 14 16 9L17 19Q-20 23-51 16Z",mint,4)
    + l("M-21-15l-5 8m16-6-4 8",ink,3))
  + g(82,49,-29,1,
    p("M-21-13Q-5-7 12-15C32-27 53 7 42 17Q17 22-21 17Z",milk,5)
    + p("M-22 8Q18 14 44 8L43 18Q20 23-21 17Z",mint,4)
    + l("M11-14l5 8m5-9 5 7",ink,3)));

const hello = g(538,55,18,1,
  p("M-23 27C-42 10-49-9-38-11Q-31-13-24-2L-30-28C-32-43-17-44-13-31L-8-14L-9-36C-9-52 8-53 9-37L10-16L16-30C22-43 35-38 31-23L27-5C37-20 52-14 43 2L27 27Q4 44-23 27Z",milk,5)
  + l("M-23-1Q1-3 6 15M-25 23Q2 35 29 23",ink,3));

const robotrix = legs
  + tube("M306 164Q263 171 290 237M480 156Q538 169 530 83",33)
  + l("M271 172l24 23m-31 3 35 5m-29 18 32-6M499 140l5 32m9-39 17 30m-16-44 30 12m-30-28 32 6",ink,3)
  + hello + g(396,146,7,.99,robot())
  + g(295,244,0,.92,paw(0,0,12,milk))
  + l("M474 30l-12-13m21 32-27-4M573 106l20 9",jade,5);

const mousey = tube("M169 238C85 256 32 189 73 175C112 160 109 217 51 212Q28 210 9 228",5,mint)
  + p("M91 249Q113 203 181 209Q210 205 232 249Z",ink,4)
  + g(176,207,-10,.72,mouse())
  + g(125,252,4,.72,paw(0,0,0))
  + g(238,254,-17,.72,paw(0,0,0))
  + glint(66,122,.78,mint) + glint(280,70,.67,mint)
  + l("M28 144h19m-10-10v20M250 87h12m-6-6v12",jade,4);

await writeFile("public/brand/mascots/footer.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" stroke-linecap="round" stroke-linejoin="round">${cable}${robotrix}${mousey}</svg>\n`);
