// Builds public/index.html and functions/_links.js from links.json + template.html.
// Run: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const site = JSON.parse(readFileSync("links.json", "utf8"));
const icons = JSON.parse(readFileSync("icons.json", "utf8"));
const gus = readFileSync("assets/gus.svg", "utf8").trim();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const arrow = `<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const social = site.social.map((l) => `
      <li><a class="link" href="/go/${l.slug}" data-slug="${l.slug}">
        <span class="ic">${svg(l.icon)}</span><b>${esc(l.label)}</b><span class="h">${esc(l.sub)}</span>${arrow}
      </a></li>`).join("");

const mark = {
  gusset: `<span class="slot gusslot" aria-hidden="true">${gus}</span>`,
  switchboard: `<span class="slot" aria-hidden="true"><svg class="swmark" viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><circle class="j1" cx="9" cy="9" r="3"/><circle class="j2" cx="23" cy="23" r="3"/><path d="M9 9 C9 18 23 14 23 23"/></svg></span>`,
};
mark.fly = `<span class="slot" aria-hidden="true"><svg class="flymark" viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><path class="ax" d="M9 21 16 12 23 20M16 12v-3"/><circle class="n1" cx="9" cy="21" r="2.6"/><circle class="n2" cx="16" cy="12" r="2.6"/><circle class="n3" cx="23" cy="20" r="2.6"/><circle class="n4" cx="16" cy="8" r="1.8"/></svg></span>`;
mark.scan = `<span class="slot" aria-hidden="true"><svg class="scanmark" viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><rect class="c c1" x="7" y="17" width="5.5" height="5.5" rx="1"/><rect class="c c2" x="13.25" y="17" width="5.5" height="5.5" rx="1"/><rect class="c c3" x="13.25" y="10.75" width="5.5" height="5.5" rx="1"/><rect class="c c4" x="19.5" y="17" width="5.5" height="5.5" rx="1"/></svg></span>`;
mark.guestlist = `<span class="slot" aria-hidden="true"><svg class="brickmark" viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><rect class="ph" x="10" y="6" width="12" height="20" rx="3"/><rect class="k k1" x="12.5" y="9.5" width="3" height="3" rx=".8"/><rect class="k k2" x="16.5" y="9.5" width="3" height="3" rx=".8"/><rect class="k k3" x="12.5" y="14" width="7" height="3" rx=".8"/><rect class="k k4" x="12.5" y="18.5" width="3" height="3" rx=".8"/><rect class="k k5" x="16.5" y="18.5" width="3" height="3" rx=".8"/></svg></span>`;
mark.carscan = `<span class="slot" aria-hidden="true"><svg class="carmark" viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><path class="br" d="M7 11V7h4M21 7h4v4M25 21v4h-4M11 25H7v-4"/><path class="car" d="M10 19.5h12v-2.6l-2-3.4h-7.6l-2.4 3.4Z"/><circle class="w" cx="13" cy="20" r="1.4"/><circle class="w" cx="19" cy="20" r="1.4"/></svg></span>`;
mark.range = `<span class="slot" aria-hidden="true"><svg class="rangemark" viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><path class="arc" d="M8 21a8 8 0 0 1 16 0"/><path class="needle" d="M16 21 21 15"/><circle cx="16" cy="21" r="1.8"/></svg></span>`;
mark.evantage = `<span class="slot" aria-hidden="true"><svg class="evmark" viewBox="0 0 32 32"><rect width="32" height="32" rx="9"/><path class="bolt" d="M17.6 6 10 17h5.4l-1 9L22 15h-5.6l1.2-9Z"/></svg></span>`;
const board = `<span class="demo" aria-hidden="true"><span><span class="board">
          <svg viewBox="0 0 268 76"><path class="ln" d="M14 38 C 100 38, 130 12, 200 12"/><path class="ln" d="M14 38 H 200"/><path class="ln" d="M14 38 C 100 38, 130 64, 200 64"/>
          <circle class="src" cx="14" cy="38" r="5"/><circle class="dst" cx="200" cy="12" r="5"/><circle class="dst" cx="200" cy="38" r="5"/><circle class="dst" cx="200" cy="64" r="5"/>
          <text class="lb" x="212" y="16">Haiku</text><text class="lb" x="212" y="42">Sonnet</text><text class="lb" x="212" y="68">Opus</text><circle class="pk" cx="14" cy="38" r="0"/></svg>
          <span class="cap"><span>1 · Read the ticket</span><b>→ Haiku</b></span>
        </span></span></span>`;
const flyDemo = `<span class="demo" aria-hidden="true"><span><span class="board flyboard">
          <svg viewBox="0 0 268 76"><circle class="glow" cx="196" cy="36" r="22"/><circle class="sugar" cx="196" cy="36" r="6"/>
          <path class="trail" id="flytrail" d="M14 62 C 50 66, 58 18, 100 26 S 150 52, 186 38"/>
          <g class="fly"><ellipse cx="0" cy="0" rx="5.5" ry="3.4"/><circle cx="5" cy="0" r="2.2"/><animateMotion dur="3.4s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"><mpath href="#flytrail"/></animateMotion></g>
          <g class="nr">${[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${232+(i%3)*12}" cy="${24+Math.floor(i/3)*12}" r="3" style="animation-delay:${(i*0.37%1.4).toFixed(2)}s"/>`).join("")}</g></svg>
          <span class="cap"><span>sugar → 867 neurons → MN9</span><b>eats</b></span>
        </span></span></span>`;
// Vision Scan: a camera sweeps across a little room and blocks fill in behind it.
const scanCells = [[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[0,3],[0,2],[0,1],[9,3],[9,2],[3,3],[4,3],[4,2],[6,3],[7,3]];
const scanDemo = `<span class="demo" aria-hidden="true"><span><span class="board scanboard">
          <svg viewBox="0 0 268 76"><g transform="translate(14 4)">${scanCells.map(([x,y],i)=>`<rect class="blk" x="${x*13}" y="${y*13}" width="11" height="11" rx="2" style="animation-delay:${(x*0.16).toFixed(2)}s"/>`).join("")}</g>
          <g class="cam"><path class="fov" d="M0 0 L-26 -40 L26 -40Z"/><circle r="4.5"/><animateTransform attributeName="transform" type="translate" values="40 70;120 70;40 70" dur="3.2s" repeatCount="indefinite"/></g>
          <g class="pip"><rect x="178" y="10" width="34" height="44" rx="5" class="pc"/><rect x="216" y="10" width="34" height="44" rx="5" class="pd"/></g></svg>
          <span class="cap"><span>camera → AI depth → 10 cm blocks</span><b>filled</b></span>
        </span></span></span>`;
// Car Scan: brackets lock onto a car, then the guess and price land.
const carDemo = `<span class="demo" aria-hidden="true"><span><span class="board carboard">
          <svg viewBox="0 0 268 76"><path class="road" d="M8 66H260"/>
          <path class="body" d="M70 58h112c4 0 6-2 6-6v-6c0-3-2-5-5-6l-18-4-14-12c-2-2-5-3-8-3h-34c-3 0-6 1-8 3l-13 12-14 3c-4 1-6 4-6 7v6c0 4 2 6 2 6Z"/>
          <circle class="wh" cx="95" cy="58" r="8"/><circle class="wh" cx="160" cy="58" r="8"/>
          <path class="lock" d="M58 28v-12h12M182 16h12v12M194 58v12h-12M70 70H58V58"/>
          <path class="sweep" d="M60 16V70"/></svg>
          <span class="cap"><span>detect → outline → match</span><b>make · model · price</b></span>
        </span></span></span>`;
const NEW_DAYS = 10, now = Date.now();
const isNew = (p) => p.added && (now - Date.parse(p.added)) / 864e5 <= NEW_DAYS;
const demos = { switchboard: board, fly: flyDemo, scan: scanDemo, carscan: carDemo };
const row = (p) => `
      <li><a class="proj" href="/go/${p.slug}" data-slug="${p.slug}">
        ${mark[p.slug] || "<span></span>"}
        <span><b>${esc(p.label)}</b>${isNew(p) ? `<span class="pill new">New</span>` : ""}${p.tag ? `<span class="pill">${esc(p.tag)}</span>` : ""}<p>${esc(p.desc)}</p>${p.domain ? `<span class="dom">${esc(p.domain)}</span>` : ""}${p.slug === "gusset" ? `<span class="bubble" aria-hidden="true">What did you work on today?</span>` : ""}${demos[p.slug] || ""}</span>${arrow}
      </a></li>`;
const building = site.building.map(row).join("");
const projects = site.projects.map(row).join("");
const html = readFileSync("template.html", "utf8")
  .replaceAll("{{url}}", site.url)
  .replaceAll("{{tagline}}", esc(site.tagline))
  .replaceAll("{{bio}}", esc(site.bio))
  .replaceAll("{{signoff}}", esc(site.signoff))
  .replaceAll("{{year}}", String(new Date().getFullYear()))
  .replace("{{social}}", social)
  .replace("{{building}}", building)
  .replace("{{projects}}", projects);
if (/\{\{\w+\}\}/.test(html)) throw new Error("unfilled placeholder: " + html.match(/\{\{\w+\}\}/)[0]);
writeFileSync("public/index.html", html);
writeFileSync("public/evantage.html", readFileSync("evantage.html", "utf8").replaceAll("{{url}}", site.url).replaceAll("{{year}}", String(new Date().getFullYear())));

const map = Object.fromEntries([...site.social, ...site.building, ...site.projects].filter((l) => l.slug && l.url).map((l) => [l.slug, l.url]));
mkdirSync("functions", { recursive: true });
writeFileSync("functions/_links.js", `// Generated by build.mjs from links.json. Do not edit by hand.\nexport const LINKS = ${JSON.stringify(map, null, 2)};\n`);
console.log("built", Object.keys(map).join(", "), (html.length / 1024).toFixed(1) + "KB");
