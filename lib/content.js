/* Page ka static content (server pe banta hai, taaki page load pe kuch bhi khisakta nahi). */

export const heroPlace = W => W.venue.addr.split(",").slice(-2, -1)[0].trim();

export const calendarURL = W =>
  "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(W.bride + " weds " + W.groom) +
  "&dates=20270219/20270223&details=" + encodeURIComponent("Shaadi ke functions: " + W.events.map(e => e.name + " (" + e.day + ", " + e.time + ")").join("; ")) +
  "&location=" + encodeURIComponent(W.venue.name + ", " + W.venue.addr);

/* Jodi frame (photo ho to photo, warna initial) */
export function personHTML(p, name) {
  const ini = name[0];
  const arc = p.photo
    ? `<svg viewBox="0 0 300 380" role="img" aria-label="${name}"><defs><clipPath id="c${ini}"><path d="M20 380V140A130 130 0 0 1 280 140V380Z"/></clipPath></defs><image href="${p.photo}" x="20" y="10" width="260" height="370" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${ini})"/><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="none" stroke="#C8A45C" stroke-width="3"/><path d="M8 380V140A142 142 0 0 1 292 140V380" fill="none" stroke="#C8A45C" stroke-width=".8"/></svg>`
    : `<svg viewBox="0 0 300 380" role="img" aria-label="${name}"><defs><linearGradient id="g${ini}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#95303F"/><stop offset="1" stop-color="#4A0F1E"/></linearGradient><pattern id="p${ini}" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 0L30 15L15 30L0 15Z" fill="none" stroke="#E6CF9A" stroke-opacity=".2" stroke-width=".8"/></pattern><clipPath id="c${ini}"><path d="M20 380V140A130 130 0 0 1 280 140V380Z"/></clipPath></defs><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="url(#g${ini})"/><rect width="300" height="380" fill="url(#p${ini})" clip-path="url(#c${ini})"/><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="none" stroke="#C8A45C" stroke-width="3"/><path d="M8 380V140A142 142 0 0 1 292 140V380" fill="none" stroke="#C8A45C" stroke-width=".8"/><path d="M36 380V142A114 114 0 0 1 264 142V380" fill="none" stroke="#E6CF9A" stroke-opacity=".45" stroke-dasharray="2 5"/><text x="150" y="222" text-anchor="middle" style="font-family:var(--display)" font-size="120" fill="#E6CF9A">${ini}</text><text x="150" y="300" text-anchor="middle" style="font-family:var(--sans)" font-size="11" letter-spacing="5" fill="#E6CF9A" fill-opacity=".8">PHOTO YAHAN AAYEGI</text></svg>`;
  return arc + `<h3>${name}</h3><div class="role">${p.role}</div><p>${p.line}</p>`;
}

/* Schedule: din ke hisaab se cards */
export function schedHTML(W) {
  const days = [];
  W.events.forEach(e => {
    const p = e.day.split(", ");
    let g = days.find(x => x.d === p[0]);
    if (!g) { g = { d: p[0], w: p[1] || "", ev: [] }; days.push(g); }
    g.ev.push(e);
  });
  return days.map(g => {
    const q = g.d.split(" ");
    return `<div class="day"><div class="dd"><span class="dn">${q[0]}</span><span class="dm">${q[1]} 2027</span><span class="dw">${g.w}</span></div>
 <div class="dl">${g.ev.map(e => `<article class="ev">
   <div class="tm"><b>${e.time.split(" ")[0]}</b><small>${e.time.split(" ")[1] || ""}</small></div>
   <div class="mn"><div><h3>${e.name}<span class="dv">${e.dv}</span></h3><div class="hi">${e.hi}</div><p>${e.ras}</p></div></div>
   <div class="wh"><div class="k">Jagah</div><div>${e.where}</div><div class="k">Dress code</div>
    <div class="dc"><span class="sw" aria-hidden="true">${e.colors.map(c => `<i style="background:${c}"></i>`).join("")}</span><span>${e.dress}</span></div></div>
  </article>`).join("")}</div></div>`;
  }).join("");
}

export const infoHTML = W =>
  [["Rukne ki jagah", W.stay], ["Parking", W.parking], ["Aane ka raasta", W.travel]]
    .map(t => `<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join("");

export const numsHTML = W => W.contacts.map(c => `<div>${c.name}<small>${c.tel}</small></div>`).join("");

/* Countdown ki jagah pehle se (JS aane tak "--"), taaki layout na hile */
export const countHTML = () =>
  ["Din", "Ghante", "Minute", "Second"].map(l => `<div class="cu"><b class="foil">--</b><small>${l}</small></div>`).join("");
