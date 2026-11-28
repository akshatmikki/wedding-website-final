import { WEDDING } from "./config";
import { archSVG } from "./archSvg";
import { initToran } from "./toran";
import { initPetals } from "./petals";

let started = false;

/* Poore page ka interactive logic: countdown, schedule, music, intro. */
export function initWedding() {
  if (started) return;            // React StrictMode (dev) do baar effect chalata hai
  started = true;
const $=id=>document.getElementById(id);
$("heroPlace").textContent = WEDDING.venue.addr.split(",").slice(-2,-1)[0].trim();
$("letterH").textContent = WEDDING.bride+" aur "+WEDDING.groom+" ke vivah mein aap sabhi ko saparivaar amantrit karte hain.";
$("famB").textContent=WEDDING.families.bride.names; $("famBt").textContent=WEDDING.families.bride.text;
$("famG").textContent=WEDDING.families.groom.names; $("famGt").textContent=WEDDING.families.groom.text;
$("vName").textContent=WEDDING.venue.name; $("vAddr").textContent=WEDDING.venue.addr; $("vMap").href=WEDDING.venue.map;
$("info").innerHTML=[["Rukne ki jagah",WEDDING.stay],["Parking",WEDDING.parking],["Aane ka raasta",WEDDING.travel]].map(t=>`<div><b>${t[0]}</b><span>${t[1]}</span></div>`).join("");
$("nums").innerHTML=WEDDING.contacts.map(c=>`<div>${c.name}<small>${c.tel}</small></div>`).join("");

/* Toran (genda phool ki ladi) */
initToran();

/* Mehraab (arch) */
$("arch").innerHTML=archSVG(WEDDING);


/* Jodi frames */
(function(){
  const arc=(ini,ph)=>ph?`<svg viewBox="0 0 300 380"><defs><clipPath id="c${ini}"><path d="M20 380V140A130 130 0 0 1 280 140V380Z"/></clipPath></defs><image href="${ph}" x="20" y="10" width="260" height="370" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${ini})"/><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="none" stroke="#C8A45C" stroke-width="3"/><path d="M8 380V140A142 142 0 0 1 292 140V380" fill="none" stroke="#C8A45C" stroke-width=".8"/></svg>`:
  `<svg viewBox="0 0 300 380" role="img" aria-label="${ini}"><defs><linearGradient id="g${ini}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#95303F"/><stop offset="1" stop-color="#4A0F1E"/></linearGradient><pattern id="p${ini}" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 0L30 15L15 30L0 15Z" fill="none" stroke="#E6CF9A" stroke-opacity=".2" stroke-width=".8"/></pattern><clipPath id="c${ini}"><path d="M20 380V140A130 130 0 0 1 280 140V380Z"/></clipPath></defs><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="url(#g${ini})"/><rect width="300" height="380" fill="url(#p${ini})" clip-path="url(#c${ini})"/><path d="M20 380V140A130 130 0 0 1 280 140V380Z" fill="none" stroke="#C8A45C" stroke-width="3"/><path d="M8 380V140A142 142 0 0 1 292 140V380" fill="none" stroke="#C8A45C" stroke-width=".8"/><path d="M36 380V142A114 114 0 0 1 264 142V380" fill="none" stroke="#E6CF9A" stroke-opacity=".45" stroke-dasharray="2 5"/><text x="150" y="222" text-anchor="middle" style="font-family:var(--display)" font-size="120" fill="#E6CF9A">${ini}</text><text x="150" y="300" text-anchor="middle" style="font-family:var(--sans)" font-size="11" letter-spacing="5" fill="#E6CF9A" fill-opacity=".8">PHOTO YAHAN AAYEGI</text></svg>`;
  const one=(id,p,name)=>{$(id).innerHTML=arc(name[0],p.photo)+`<h3>${name}</h3><div class="role">${p.role}</div><p>${p.line}</p>`};
  one("ppB",WEDDING.people.bride,WEDDING.bride); one("ppG",WEDDING.people.groom,WEDDING.groom);
})();

/* Girti pankhudiyan */
initPetals($("petals"));

/* Countdown */
const target = new Date(WEDDING.countdownTo).getTime();
function tick(){
  const d=target-Date.now(), el=$("count");
  if(d<=0){el.innerHTML='<div class="cu" style="flex:1"><b class="foil" style="font-size:30px">Shubh Vivah!</b><small>Aashirwad dene ke liye shukriya</small></div>';return false;}
  const s=Math.floor(d/1000),v=[[Math.floor(s/86400),"Din"],[Math.floor(s%86400/3600),"Ghante"],[Math.floor(s%3600/60),"Minute"],[s%60,"Second"]];
  el.innerHTML=v.map(([n,l])=>`<div class="cu"><b class="foil">${String(n).padStart(2,"0")}</b><small>${l}</small></div>`).join("");
  return true;
}
if(tick()){const t=setInterval(()=>{if(!tick())clearInterval(t)},1000);}

/* Schedule */
const days=[];
WEDDING.events.forEach(e=>{const p=e.day.split(", ");let g=days.find(x=>x.d===p[0]);if(!g){g={d:p[0],w:p[1]||"",ev:[]};days.push(g);}g.ev.push(e);});
$("sched").innerHTML=days.map(g=>{const q=g.d.split(" ");return `
 <div class="day"><div class="dd"><span class="dn">${q[0]}</span><span class="dm">${q[1]} 2027</span><span class="dw">${g.w}</span></div>
 <div class="dl">${g.ev.map(e=>`
  <article class="ev">
   <div class="tm"><b>${e.time.split(" ")[0]}</b><small>${e.time.split(" ")[1]||""}</small></div>
   <div class="mn"><div><h3>${e.name}<span class="dv">${e.dv}</span></h3><div class="hi">${e.hi}</div><p>${e.ras}</p></div></div>
   <div class="wh"><div class="k">Jagah</div><div>${e.where}</div><div class="k">Dress code</div>
    <div class="dc"><span class="sw" aria-hidden="true">${e.colors.map(c=>`<i style="background:${c}"></i>`).join("")}</span><span>${e.dress}</span></div></div>
  </article>`).join("")}</div></div>`;}).join("");

/* Cards scroll pe halke se upar aate hain */
if("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("shown");io.unobserve(en.target);}}),{threshold:.15});
  document.querySelectorAll(".ev").forEach(el=>{el.classList.add("rv");io.observe(el);});
}

/* FAQ */

/* Google Calendar */
$("cal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(WEDDING.bride+" weds "+WEDDING.groom)+"&dates=20270219/20270223&details="+encodeURIComponent("Shaadi ke functions: "+WEDDING.events.map(e=>e.name+" ("+e.day+", "+e.time+")").join("; "))+"&location="+encodeURIComponent(WEDDING.venue.name+", "+WEDDING.venue.addr);

/* ===== Music (song file: public/Leja.mp3) ===== */
const Music=(()=>{
  let audio,fade,playing=false;
  const VOL=.6, START=50;
  function ramp(to,done){
    clearInterval(fade);
    fade=setInterval(()=>{
      const v=audio.volume+(to>audio.volume?.05:-.05);
      if(Math.abs(to-audio.volume)<=.05){audio.volume=to;clearInterval(fade);done&&done();}
      else audio.volume=Math.min(1,Math.max(0,v));
    },60);
  }
  function init(){
    audio=new Audio("/Leja.mp3#t="+START);audio.preload="auto";audio.volume=0;
    audio.addEventListener("ended",()=>{audio.currentTime=START;if(playing)audio.play().catch(()=>{});});
  }
  return{
    get on(){return playing;},
    start(){if(!audio)init();playing=true;audio.play().then(()=>ramp(VOL)).catch(()=>{playing=false;setMusUI();});},
    stop(){playing=false;if(audio)ramp(0,()=>audio.pause());},
    hide(h){if(!audio)return;if(h)audio.pause();else if(playing)audio.play().catch(()=>{});}
  };
})();
document.addEventListener("visibilitychange",()=>Music.hide(document.hidden));
function setMusUI(){const on=Music.on;$("mus").setAttribute("aria-pressed",on);$("musT").textContent=on?"Music on":"Music off";$("wave").style.display=on?"":"none";}
$("mus").onclick=()=>{Music.on?Music.stop():Music.start();setMusUI();};
/* ===== Darwaze ===== */
const intro=$("intro"), vid=$("introVid"), skip=$("skipBtn");
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
$("openBtn").onclick=()=>{
  intro.classList.add("open");Music.start();setMusUI();skip.hidden=true;
  setTimeout(()=>{intro.classList.add("gone");document.body.style.overflow="";},2000);
  setTimeout(()=>{intro.hidden=true;vid.pause();vid.removeAttribute("src");vid.load();},2700);
};
if(reduced){intro.hidden=true;}
else{document.body.style.overflow="hidden";}

/* ===== Intro video ===== */
(function(){
  const cfg=WEDDING.intro||{};
  const src=(matchMedia("(max-aspect-ratio: 1/1)").matches&&cfg.videoMobile)||cfg.video;
  if(!src||reduced)return;
  let done=false,wait;
  const ready=()=>{if(done)return;done=true;clearTimeout(wait);intro.classList.add("ready");skip.hidden=true;};
  // Video na mile / autoplay block ho: seedha purana intro (doors + card)
  const fail=()=>{clearTimeout(wait);vid.pause();vid.removeAttribute("src");intro.classList.remove("vid","playing","ready");skip.hidden=true;done=true;};
  intro.classList.add("vid");
  vid.muted=true;vid.defaultMuted=true;vid.playsInline=true;vid.setAttribute("playsinline","");
  vid.loop=!!cfg.loop;
  vid.addEventListener("error",fail,{once:true});
  vid.addEventListener("playing",()=>{
    if(done)return;
    clearTimeout(wait);intro.classList.add("playing");
    if(cfg.loop)wait=setTimeout(ready,(cfg.showAfter??3)*1000);
    else skip.hidden=false;
  },{once:true});
  vid.addEventListener("ended",ready);
  skip.onclick=()=>{vid.pause();ready();};
  wait=setTimeout(()=>{if(!intro.classList.contains("playing"))fail();},4000); // slow network
  vid.src=src;
  vid.play().catch(fail);
})();
}
