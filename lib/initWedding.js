import { WEDDING } from "./config";
import { initToran } from "./toran";
import { initPetals } from "./petals";
import { COUNT_LABELS } from "./content";

let started = false;

/* Poore page ka interactive logic: countdown, schedule, music, intro. */
export function initWedding() {
  if (started) return;            // React StrictMode (dev) do baar effect chalata hai
  started = true;
const $=id=>document.getElementById(id);
/* Toran (genda phool ki ladi) */
initToran();

/* Countdown */
const target = new Date(WEDDING.countdownTo).getTime();
function tick(){
  const d=target-Date.now(), el=$("count");
  if(d<=0){el.innerHTML='<div class="cu" style="flex:1"><b class="foil" style="font-size:30px">शुभ विवाह सम्पन्न</b><small>आशीर्वाद के लिए हार्दिक धन्यवाद</small></div>';return false;}
  const s=Math.floor(d/1000),v=[[Math.floor(s/86400),COUNT_LABELS[0]],[Math.floor(s%86400/3600),COUNT_LABELS[1]],[Math.floor(s%3600/60),COUNT_LABELS[2]],[s%60,COUNT_LABELS[3]]];
  el.innerHTML=v.map(([n,l])=>`<div class="cu"><b class="foil">${String(n).padStart(2,"0")}</b><small>${l}</small></div>`).join("");
  return true;
}
if(tick()){const t=setInterval(()=>{if(!tick())clearInterval(t)},1000);}

/* Cards scroll pe halke se upar aate hain */
if("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("shown");io.unobserve(en.target);}}),{threshold:.15});
  document.querySelectorAll(".ev").forEach(el=>{el.classList.add("rv");io.observe(el);});
}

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
function setMusUI(){const on=Music.on;$("mus").setAttribute("aria-pressed",on);$("musT").textContent=on?"संगीत चालू":"संगीत बंद";$("wave").style.display=on?"":"none";}
$("mus").onclick=()=>{Music.on?Music.stop():Music.start();setMusUI();};
/* ===== Darwaze ===== */
const intro=$("intro"), vid=$("introVid"), skip=$("skipBtn");
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Hero ki animations (pankhudiyan, toran) darwaze khulne ke baad hi shuru: load fast, CPU free */
let heroOn=false;
function startHero(){
  if(heroOn)return;heroOn=true;
  initPetals($("petals"));
  document.querySelector(".hero .garland")?.classList.remove("idle");
}
$("openBtn").onclick=()=>{
  intro.classList.add("open");Music.start();setMusUI();skip.hidden=true;
  setTimeout(startHero,900);
  setTimeout(()=>{intro.classList.add("gone");document.body.style.overflow="";},2000);
  setTimeout(()=>{intro.hidden=true;vid.pause();vid.removeAttribute("src");vid.load();},2700);
};
if(reduced){intro.hidden=true;startHero();}
else{
  document.body.style.overflow="hidden";
  /* Intro ki halki animations (toran, darwaze ki roshni) page load poora hone ke baad */
  const live=()=>{intro.classList.add("live");intro.querySelector(".garland")?.classList.remove("idle");};
  const later=()=>("requestIdleCallback" in window)?requestIdleCallback(live,{timeout:1500}):setTimeout(live,600);
  if(document.readyState==="complete")later();else addEventListener("load",later,{once:true});
}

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
