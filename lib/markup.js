/* Poore page ka HTML (server pe ek baar banta hai).
   Ek hi HTML string hone se React ko browser mein sirf ek element "hydrate" karna padta hai,
   saikdon elements nahi. Isse mobile pe page jaldi interactive hota hai (Lighthouse TBT kam). */
import { archSVG } from "./archSvg.js";
import { calendarURL, personHTML, schedHTML, infoHTML, numsHTML, countHTML, mapBox } from "./content.js";

/* "A एवं B" ko do line mein todo, taaki koi naam beech se na toote */
const pair = s => String(s).replace(" एवं ", " एवं<br>");

const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/* Vadhu / Var card: naam sabse upar, phir ek pankti, phir mata-pita aur dada-dadi */
const famCard = (f, rel) => `<div class="fc">
        <div class="rel">${rel}</div>
        <div class="hon">${f.hon}</div>
        <div class="child">${f.child}</div>
        ${f.line ? `<p class="fline">${f.line}</p>` : ""}
        <svg class="orn sm" aria-hidden="true"><use href="#orn"/></svg>
        <div class="blk"><span class="gpk">${f.text}</span><div class="who">${pair(f.names)}</div></div>
        ${f.grand ? `<div class="blk gp"><span class="gpk">${f.grandText || ""}</span><div class="who">${pair(f.grand)}</div></div>` : ""}
      </div>`;

const DOOR = `<div class="face"><div class="frm"></div><div class="arc"><i></i></div><div class="pnl"></div><div class="pnl low"></div><div class="ring"></div><div class="stile"></div></div>`;

const BOKEH = [[6, 30, 60, 1], [18, 72, 90, 3], [34, 16, 46, 5], [48, 60, 70, 2], [58, 10, 110, 6], [70, 80, 64, 4], [84, 26, 86, 7], [92, 62, 50, 1], [40, 88, 54, 8], [76, 45, 44, 3]]
  .map(([l, t, s, d]) => `<i style="left:${l}%;top:${t}%;width:${s}px;height:${s}px;animation-delay:-${d}s"></i>`).join("");

export function pageHTML(W) {
  return `
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="orn" viewBox="0 0 190 16"><path d="M0 8H74M116 8H190" stroke="#C8A45C" stroke-width="1"/><path d="M95 1L104 8L95 15L86 8Z" fill="none" stroke="#C8A45C" stroke-width="1.2"/><circle cx="78" cy="8" r="2" fill="#C8A45C"/><circle cx="112" cy="8" r="2" fill="#C8A45C"/></symbol>
</defs></svg>

<div id="intro" role="dialog" aria-label="शुभ विवाह निमंत्रण">
  <div class="doors" aria-hidden="true"><div class="door l">${DOOR}</div><div class="door r">${DOOR}</div></div>
  <div class="seam" aria-hidden="true"></div>
  <div class="garland itor idle" aria-hidden="true"></div>
  <video id="introVid" class="ivid" muted playsinline preload="none" aria-hidden="true"></video>
  <button class="skip" id="skipBtn" type="button" hidden>आगे बढ़ें</button>
  <div class="emb">
    <div class="sv">॥ श्री गणेशाय नमः ॥</div>
    <svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="72" fill="none" stroke="#C8A45C" stroke-width="1"/><circle cx="75" cy="75" r="66" fill="none" stroke="#C8A45C" stroke-width=".6" stroke-dasharray="1.5 4"/><text x="75" y="88" text-anchor="middle" style="font-family:var(--display)" font-size="44" fill="#E6CF9A">S&#160;&amp;&#160;A</text></svg>
    <div class="nm">${W.brideHi} <span>संग</span> ${W.groomHi}</div>
    <div class="sub">शुभ विवाह निमंत्रण</div>
    <button class="gbtn" id="openBtn" type="button">निमंत्रण खोलें</button>
  </div>
</div>

<button class="mus" id="mus" type="button" aria-pressed="false">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path id="wave" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>
  <span id="musT">संगीत बंद</span>
</button>
<button class="mus asc" id="asc" type="button" aria-pressed="false" hidden>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 6l5 5 5-5"/><path d="M7 13l5 5 5-5"/></svg>
  <span id="ascT">स्वतः स्क्रॉल</span>
</button>
<button class="mus ascSp" id="ascSp" type="button" aria-label="स्क्रॉल की गति बदलें" hidden>1×</button>

<header class="hero bleed on-em grainy" id="top">
  <div class="garland idle" aria-hidden="true"></div>
  <div class="bokeh paused" aria-hidden="true">${BOKEH}</div>
  <canvas id="petals" aria-hidden="true"></canvas>
  <div class="mangal" lang="sa">
    <span class="om" aria-hidden="true">ॐ</span>
    <p>वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
  </div>
  <div class="in">
    <div class="htext">
      <p class="shk">॥ शुभ विवाह ॥</p>
      <h1 class="names foil" aria-label="${attr(W.brideHi + " संग " + W.groomHi)}"><span>${W.brideHi}</span><em>संग</em><span>${W.groomHi}</span></h1>
      <div class="hmeta"><span><b>${W.dateHi.d}</b> ${W.dateHi.m}</span><span>${W.dateHi.w}</span></div>
      <p class="lead">${W.text.lead}</p>
      <div class="count" id="count">${countHTML()}</div>
    </div>
    <div class="arch" id="arch">${archSVG(W)}</div>
  </div>
</header>

<section class="letter bleed" id="parivaar">
  <div class="in">
    <div class="kick">सादर आमंत्रण</div>
    <h2 id="letterH">${W.text.letterTitle}</h2>
    <p class="lt">${W.text.letterBody}</p>
    <svg class="orn" aria-hidden="true"><use href="#orn"/></svg>
    <div class="fam">
      ${famCard(W.families.bride, "वधु पक्ष")}
      ${famCard(W.families.groom, "वर पक्ष")}
    </div>
  </div>
</section>

<section class="cpl bleed on-em grainy" id="couple">
  <div class="in">
    <div class="sec-h"><div class="kick">मिलिए</div><h2>${W.text.coupleTitle}</h2></div>
    <div class="row">
      <div class="pp">${personHTML(W.people.bride, W.brideHi, W.bride[0])}</div>      <div class="pp">${personHTML(W.people.groom, W.groomHi, W.groom[0])}</div>
    </div>
  </div>
</section>

<section class="sched bleed" id="events">
  <div class="in">
    <div class="sec-h">
      <div class="kick">${W.text.schedKick}</div>
      <h2>${W.text.schedTitle}</h2>
      <p>${W.text.schedBody}</p>
    </div>
    <div id="sched">${schedHTML(W)}</div>
  </div>
</section>

<section class="venue bleed on-em grainy" id="venue">
  <div class="in grid">
    <div>
      <div class="kick">पधारिए</div>
      <h2>${W.venue.name}</h2>
      <p class="vw">${W.text.venueWelcome}</p>
      <p class="addr">${W.venue.addr}</p>
      <div class="acts"><a class="gbtn solid" href="${attr(W.venue.map)}" target="_blank" rel="noopener"><svg class="bic gmap" viewBox="0 0 92.3 132.3" aria-hidden="true"><path fill="#1a73e8" d="M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z"/><path fill="#ea4335" d="M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z"/><path fill="#4285f4" d="M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3"/><path fill="#fbbc04" d="M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3"/><path fill="#34a853" d="M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2"/></svg>नक्शे पर देखें</a><a class="gbtn" href="${attr(calendarURL(W))}" target="_blank" rel="noopener"><svg class="bic" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M4 6.5h16v13.5H4zM4 10.5h16M8 3.5v4M16 3.5v4"/></svg>कैलेंडर में जोड़ें</a></div>
      ${W.venue.embed ? mapBox(W.venue.embed, W.venue.name) : ""}
    </div>
    <div class="info">${infoHTML(W)}</div>
  </div>
</section>

<footer class="fin bleed" id="contact">
  <div class="in">
    <div class="kick">${W.compliments.title}</div>
    <p class="cmp">${W.compliments.names.replace(" एवं ", "<br>एवं ")}</p>
    <div class="bro-t">${W.compliments.brothersTitle}</div>
    <p class="bro">${W.compliments.brothers}</p>
    <svg class="orn" aria-hidden="true"><use href="#orn"/></svg>
    <div class="kick rsvp">${W.text.rsvpTitle}</div>
    <p>${W.text.contactBody}</p>
    <div class="nums">${numsHTML(W)}</div>
    <p class="bless">${W.text.blessing}</p>
    <p class="await">${W.text.await}</p>
    <div class="sig">${W.familySign}</div>
  </div>
</footer>`;
}
