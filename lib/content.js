/* Page ka static content (server pe banta hai, taaki page load pe kuch bhi khisakta nahi). */

const MONTH = { Jan: "जनवरी", Feb: "फ़रवरी", Mar: "मार्च" };
const MNUM = { Jan: "01", Feb: "02", Mar: "03" };

/* "25 Jan" -> Date (2027) */
const toDate = d => { const [n, m] = d.split(" "); return new Date(Date.UTC(2027, +MNUM[m] - 1, +n)); };
const ymd = dt => dt.toISOString().slice(0, 10).replace(/-/g, "");

/* "10:00 AM" -> ["10:00", "सुबह"] */
export function timeHi(t) {
  const [hm, ap] = t.split(" "), h = parseInt(hm, 10) % 12 + (ap === "PM" ? 12 : 0);
  const part = h < 12 ? "सुबह" : h < 16 ? "दोपहर" : h < 20 ? "शाम" : "रात";
  return [hm, part];
}

/* Calendar: pehli rasam ke din se aakhri rasam ke agle din tak (events se apne aap) */
function calDates(W) {
  const ds = W.events.map(e => toDate(e.day)).sort((a, b) => a - b);
  const end = new Date(ds[ds.length - 1]); end.setUTCDate(end.getUTCDate() + 1);
  return ymd(ds[0]) + "/" + ymd(end);
}

export const calendarURL = W =>
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(W.bride + " weds " + W.groom) +
  "&dates=" + calDates(W) + "&details=" + encodeURIComponent(W.events.map(e => e.en + " (" + e.day + ", " + e.time + ")").join("; ")) +
  "&location=" + encodeURIComponent(W.venue.nameEn + ", " + W.venue.addrEn);

/* Jodi frame (photo ho to photo, warna English initial ka monogram) */
/* Photo data-lazy se aati hai: section paas aane par hi download (initWedding.js) */
/* zoom + focus ho to photo ko bada karke focus point (0-1) ko frame ke beech mein rakho */
function photoImg(p) {
  if (!(p.zoom && p.size)) return `<image data-lazy="${p.photo}" x="20" y="10" width="260" height="370" preserveAspectRatio="xMidYMid slice"/>`;
  const [W, H] = p.size, [fx, fy] = p.focus || [.5, .5];
  const s = Math.max(260 / W, 370 / H) * p.zoom, dw = W * s, dh = H * s;
  const x = Math.min(20, Math.max(280 - dw, 150 - fx * dw));
  const y = Math.min(10, Math.max(380 - dh, 195 - fy * dh));
  return `<image data-lazy="${p.photo}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}"/>`;
}

export function personHTML(p, name, ini) {
  const arc = p.photo
    ? `<svg viewBox="0 0 300 380" role="img" aria-label="${name}"><defs><clipPath id="c${ini}"><path d="M20 380V140A130 130 0 0 1 280 140V380Z"/></clipPath></defs><g clip-path="url(#c${ini})">${photoImg(p)}</g><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="none" stroke="#C8A45C" stroke-width="3"/><path d="M8 380V140A142 142 0 0 1 292 140V380" fill="none" stroke="#C8A45C" stroke-width=".8"/></svg>`
    : `<svg viewBox="0 0 300 380" role="img" aria-label="${name}"><defs><linearGradient id="g${ini}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#95303F"/><stop offset="1" stop-color="#4A0F1E"/></linearGradient><pattern id="p${ini}" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 0L30 15L15 30L0 15Z" fill="none" stroke="#E6CF9A" stroke-opacity=".2" stroke-width=".8"/></pattern><clipPath id="c${ini}"><path d="M20 380V140A130 130 0 0 1 280 140V380Z"/></clipPath></defs><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="url(#g${ini})"/><rect width="300" height="380" fill="url(#p${ini})" clip-path="url(#c${ini})"/><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="none" stroke="#C8A45C" stroke-width="3"/><path d="M8 380V140A142 142 0 0 1 292 140V380" fill="none" stroke="#C8A45C" stroke-width=".8"/><path d="M36 380V142A114 114 0 0 1 264 142V380" fill="none" stroke="#E6CF9A" stroke-opacity=".45" stroke-dasharray="2 5"/><text x="150" y="250" text-anchor="middle" style="font-family:var(--display)" font-size="120" fill="#E6CF9A">${ini}</text></svg>`;
  return arc + `<h3>${name}</h3><div class="role">${p.role}</div><p>${p.line}</p>`;
}

/* Pehnava: ek line, ya [label, text] ki list (jaise purush / mahilaen) */
const dressHTML = d => Array.isArray(d)
  ? d.map(([k, t]) => `<span class="dl1"><b>${k}:</b> ${t}</span>`).join("")
  : d;

/* Schedule: din ke hisaab se cards */
export function schedHTML(W) {
  const days = [];
  W.events.forEach(e => {
    let g = days.find(x => x.d === e.day);
    if (!g) { g = { d: e.day, w: e.dayHi, ev: [] }; days.push(g); }
    g.ev.push(e);
  });
  return days.map(g => {
    const [num, mon] = g.d.split(" ");
    return `<div class="day"><div class="dd"><span class="dn">${num}</span><span class="dm">${MONTH[mon] || mon} 2027</span><span class="dw">${g.w}</span></div>
 <div class="dl">${g.ev.map(e => {
      const [hm, auto] = timeHi(e.time), part = e.part || auto;
      return `<article class="ev">
   <div class="tm"><b>${hm}</b><small>${part}</small></div>
   <div class="mn"><div><h3>${e.name}</h3><div class="en">${e.en}</div><div class="hi">${e.tag}</div><p>${e.ras}</p></div></div>
   <div class="wh"><div class="k">स्थान</div><div class="pl"><b>${W.venue.short}</b>${e.where}</div>${e.dress ? `<div class="k">पहनावा</div>
    <div class="dc"><span class="sw" aria-hidden="true">${(e.colors || []).map(c => `<i style="background:${c}"></i>`).join("")}</span><span>${dressHTML(e.dress)}</span></div>` : ""}</div>
  </article>`;
    }).join("")}</div></div>`;
  }).join("");
}

/* Chhota Google Maps box (iframe, bina API key) */
export const mapBox = (src, title) =>
  `<iframe class="mapbox" src="${src.replace(/&/g, "&amp;")}" title="${title} का नक्शा" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;

export const infoHTML = W =>
  [["ठहरने की व्यवस्था", W.stay, W.hotel && W.hotel.map && [W.hotel.map, "होटल का नक्शा देखें"], W.hotel && W.hotel.embed && mapBox(W.hotel.embed, W.hotel.name)],
   ["कैसे पहुँचें", W.travel], ["पार्किंग", W.parking]]
    .filter(t => t[1])
    .map(([h, txt, link, box]) => `<div><b>${h}</b>${Array.isArray(txt) ? `<ul>${txt.map(t => `<li><span>${t}</span></li>`).join("")}</ul>` : `<span>${txt}</span>`}${box || ""}${link ? `<a class="ilink" href="${link[0].replace(/&/g, "&amp;")}" target="_blank" rel="noopener">${link[1]} →</a>` : ""}</div>`).join("");

export const numsHTML = W =>
  W.contacts.map(c => `<a href="tel:${c.tel.replace(/[^+\d]/g, "")}">${c.name}${c.rel ? ` <span>(${c.rel})</span>` : ""}<small>${c.tel}</small></a>`).join("");

export const COUNT_LABELS = ["दिन", "घंटे", "मिनट", "सेकंड"];

/* Countdown ki jagah pehle se (JS aane tak "--"), taaki layout na hile */
export const countHTML = () =>
  COUNT_LABELS.map(l => `<div class="cu"><b class="foil">--</b><small>${l}</small></div>`).join("");
