/* Toran / bandhanwar: genda phool + aam ke patte + ghanti, halke se hilta hua.
   Performance: har hilne wala hissa (jhool, ladi, ghanti) apni alag GPU layer hai,
   aur har genda ek baar image banta hai, isliye animation main thread pe bojh nahi daalti. */

const TILE = 180;
let uid = 0;

function rnd(seed) {           // chhota deterministic random, taaki har reload pe same dikhe
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => (s = s * 16807 % 2147483647) / 2147483647;
}


/* Asli genda: ~50 jhaalardaar pankhudiyan, bahar gehri, andar halki, gumbad jaisa.
   Har variant ek baar image ban jaata hai (browser cache karta hai), isliye animation smooth rehti hai. */
const FRILL = "M0 0C-1.5-.8-2.3-2.6-2-3.9Q-1.5-4.7-1-4.1Q-.5-4.9 0-4.2Q.5-4.9 1-4.1Q1.5-4.7 2-3.9C2.3-2.6 1.5-.8 0 0Z";
const COLS = {
  o: { c: ["#C9560A", "#E36A0C", "#F2830F", "#FB9A26", "#FFB24A", "#FFC46A"], e: "#8E3A05" },
  y: { c: ["#C98A04", "#E2A106", "#F2B80E", "#FBCB2A", "#FFDA52", "#FFE47A"], e: "#946204" }
};
const FLOWERS = {};
function flowerURI(c, v) {
  const key = c + v;
  if (FLOWERS[key]) return FLOWERS[key];
  const { c: cols, e: edge } = COLS[c], R = rnd((c === "o" ? 11 : 31) + v * 7);
  let g = "";
  [[18, 4.2, 1.05], [15, 3.1, .92], [12, 2.1, .8], [8, 1.1, .66], [5, .3, .55]].forEach(([n, d, sc], li) => {
    for (let i = 0; i < n; i++) {
      const a = i * 360 / n + R() * 14, dd = d + R() * .5, ss = sc * (.9 + R() * .25);
      const col = cols[Math.min(cols.length - 1, li + (R() < .3 ? 1 : 0))];
      g += `<path d="${FRILL}" fill="${col}" stroke="${edge}" stroke-width=".25" stroke-opacity=".4" transform="rotate(${a.toFixed(0)}) translate(0 ${(-dd + 3.6 * ss).toFixed(2)}) scale(${ss.toFixed(2)})"/>`;
    }
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-7.2 -7.2 14.4 14.4"><defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".6"/></filter><radialGradient id="s" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#3a0a00" stop-opacity="0"/><stop offset="1" stop-color="#3a0a00" stop-opacity=".45"/></radialGradient></defs><circle cx=".5" cy="1" r="6.2" fill="#000" opacity=".35" filter="url(#b)"/><circle r="6.4" fill="${edge}"/>${g}<circle r="6.9" fill="url(#s)"/></svg>`;
  return (FLOWERS[key] = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })));
}

function defs(p) {
  return `<defs>
  <linearGradient id="${p}lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6FAE45"/><stop offset=".6" stop-color="#3F7A2A"/><stop offset="1" stop-color="#2A5520"/></linearGradient>
  <linearGradient id="${p}gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE9B4"/><stop offset=".45" stop-color="#D4AD5E"/><stop offset="1" stop-color="#7E5E20"/></linearGradient>
  <g id="${p}leaf">
    <path d="M0 0C-7.5 8 -7 22 0 31C7 22 7.5 8 0 0Z" fill="url(#${p}lf)"/>
    <path d="M0 1.5V29" stroke="#B9DC8C" stroke-opacity=".7" stroke-width=".8"/>
    <path d="M0 8l-4 3M0 13l-4.5 3M0 18l-4 3M0 23l-3 2.5M0 8l4 3M0 13l4.5 3M0 18l4 3M0 23l3 2.5" stroke="#B9DC8C" stroke-opacity=".4" stroke-width=".5"/>
  </g>
  </defs>`;
}

function build(el) {
  const w = el.clientWidth;
  if (!w || el._w === w) return;
  el._w = w;
  const p = "tr" + (uid++) + "_";
  const s = w < 600 ? .76 : 1;               // phone pe thoda chhota
  const W = w / s, n = Math.ceil(W / TILE) + 1, off = (W - (n - 1) * TILE) / 2;
  const R = rnd(7);
  const px = v => (v * s).toFixed(1) + "px";
  const fl = (x, y, c) => {
    const v = R() * 3 | 0, m = R() < .5 ? -1 : 1;
    return `<image href="${flowerURI(c, v)}" x="-7.2" y="-7.2" width="14.4" height="14.4" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${m} 1)"/>`;
  };
  const anim = (cls, min, max, style) =>
    `class="${cls}" style="${style};animation-duration:${(min + R() * (max - min)).toFixed(2)}s;animation-delay:-${(R() * 4).toFixed(2)}s"`;
  // chhota svg: viewBox toran units mein, size px mein
  const svg = (x0, y0, ww, hh, body) =>
    `<svg width="${px(ww)}" height="${px(hh)}" viewBox="${x0.toFixed(1)} ${y0} ${ww} ${hh}" aria-hidden="true" focusable="false">${body}</svg>`;

  let leaves = "", parts = "";
  for (let t = 0; t < n; t++) {
    const sx = off + t * TILE;               // latakti ladi ki jagah
    for (let k = 1; k <= 5; k++) {           // patte (static base layer)
      const lx = sx - TILE / 2 + k * TILE / 6, a = (R() * 18 - 9).toFixed(1);
      leaves += `<use href="#${p}leaf" transform="translate(${lx.toFixed(1)} 3) rotate(${a})"/>`;
    }
    if (t < n - 1) {                         // jhool: is ladi se agli ladi tak
      let g = "";
      for (let i = 1; i < 15; i++) {
        const u = i / 15;
        g += fl(sx + u * TILE, 7 + 34 * Math.sin(Math.PI * u), i % 2 ? "o" : "y");
      }
      g += `<path d="M${sx + TILE / 2} 45l4 6.5-4 6.5-4-6.5Z" fill="url(#${p}gd)"/>`;
      parts += `<div ${anim("t-swag", 3.6, 5, `left:${px(sx)};width:${px(TILE)};height:${px(60)}`)}>${svg(sx, 0, TILE, 60, g)}</div>`;
    }
    let g = "";                              // latakti ladi + ghanti
    for (let j = 0; j < 6; j++) g += fl(sx, 9 + j * 11.6, j % 2 ? "y" : "o");
    const yb = 9 + 6 * 11.6;
    const bell = `<circle cx="0" cy="1.5" r="1.9" fill="none" stroke="#C8A45C" stroke-width="1.2"/>
      <path d="M-6 15C-6 6-3.5 3 0 3C3.5 3 6 6 6 15Z" fill="url(#${p}gd)"/>
      <path d="M-3 7C-3 11-3.5 13-4 14" stroke="#fff" stroke-opacity=".45" stroke-width="1" fill="none" stroke-linecap="round"/>
      <rect x="-7.5" y="14" width="15" height="2.4" rx="1.2" fill="#7E5E20"/>
      <circle cx="0" cy="18.2" r="2" fill="#7E5E20"/>`;
    parts += `<div ${anim("t-str", 2.6, 3.8, `left:${px(sx - 8)};width:${px(16)};height:${px(yb + 22)}`)}>${svg(sx - 8, 0, 16, yb - 6, g)}<div ${anim("t-bell", 1.8, 2.6, `left:0;top:${px(yb - 6)};width:${px(16)};height:${px(22)}`)}>${svg(-8, 0, 16, 22, bell)}</div></div>`;
  }

  el.innerHTML = `<svg class="t-base" width="${w}" height="${(40 * s).toFixed(0)}" viewBox="0 0 ${W.toFixed(1)} 40" aria-hidden="true" focusable="false">${defs(p)}<g>${leaves}</g><path d="M0 4H${W.toFixed(1)}" stroke="url(#${p}gd)" stroke-width="2.6"/></svg>${parts}`;
}

export function initToran(sel = ".garland") {
  const els = [...document.querySelectorAll(sel)];
  const run = () => els.forEach(build);
  run();
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("off", !e.isIntersecting)));
    els.forEach(el => io.observe(el));
  }
  let t;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(run, 150); });
}
