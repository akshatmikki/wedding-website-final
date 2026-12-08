import { WEDDING } from "./config.js";
import { initToran } from "./toran.js";
import { initPetals } from "./petals.js";
import { COUNT_LABELS } from "./content.js";

let started = false;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Poore page ka interactive logic: countdown, schedule, music, intro. */
export function initWedding() {
  if (started) return;            // React StrictMode (dev) do baar effect chalata hai
  started = true;
const $=id=>document.getElementById(id);
/* Toran: abhi sirf darwaze wala; hero wala darwaze khulne par (startHero) */
initToran(reducedMotion() ? ".garland" : "#intro .garland");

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
  const cards=[...document.querySelectorAll(".ev")];
  const show=el=>{el.classList.add("shown");io.unobserve(el);};
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)show(en.target);}),{threshold:.15});
  cards.forEach(el=>{el.classList.add("rv");io.observe(el);});
  /* Suraksha: agar kisi browser mein observer na chale, scroll par khud check karo, taaki card kabhi chhupe na rahein */
  let raf=0;
  const check=()=>{raf=0;const h=innerHeight;let left=0;
    for(const el of cards){if(el.classList.contains("shown"))continue;left++;const t=el.getBoundingClientRect().top;if(t<h*.92)show(el);}
    if(!left)removeEventListener("scroll",onScroll);};
  const onScroll=()=>{if(!raf)raf=setTimeout(check,80);};
  addEventListener("scroll",onScroll,{passive:true});
}

/* ===== Music (song file: WEDDING.music in config.js) =====
   iPhone/iPad Safari par audio.volume read-only hai (hamesha 1), isliye wahan fade nahi hota:
   seedha play/pause. Lock screen / Control Center se play-pause karne par button bhi sync rehta hai. */
const Music=(()=>{
  let audio,fade,playing=false,canVol=true;
  const M=WEDDING.music||{};
  const SRC=M.file, START=M.start||0;
  const VOL=.6;
  function ramp(to,done){
    clearInterval(fade);
    if(!canVol){done&&done();return;}
    fade=setInterval(()=>{
      const v=audio.volume+(to>audio.volume?.05:-.05);
      if(Math.abs(to-audio.volume)<=.05){audio.volume=to;clearInterval(fade);done&&done();}
      else audio.volume=Math.min(1,Math.max(0,v));
    },60);
  }
  /* Gaana START second se shuru ho: metadata aate hi currentTime set karo (#t= par har browser bharosa nahi karta) */
  let seeked=false;
  function seekStart(){
    if(seeked||!START)return;
    if(audio.readyState>=1){try{audio.currentTime=START;seeked=true;}catch(e){}}
  }
  function sync(on){if(playing===on)return;playing=on;setMusUI();}
  function init(){
    audio=new Audio();audio.preload="auto";
    audio.volume=.5;canVol=Math.abs(audio.volume-.5)<.01;   // iOS: volume badalta hi nahi
    audio.volume=0;
    audio.setAttribute("playsinline","");
    audio.addEventListener("loadedmetadata",seekStart);
    audio.addEventListener("ended",()=>{audio.currentTime=START;if(playing)audio.play().catch(()=>{});});
    /* Bahar se (lock screen, Control Center, headphone) pause/play hua to button bhi badle */
    audio.addEventListener("pause",()=>{if(!document.hidden&&!audio.ended&&!fade)sync(false);});
    audio.addEventListener("play",()=>sync(true));
    audio.src=SRC;
    const ms=navigator.mediaSession;
    if(ms){
      try{
        if(window.MediaMetadata)ms.metadata=new MediaMetadata({title:document.title});
        ms.setActionHandler("play",()=>{api.start();});
        ms.setActionHandler("pause",()=>{api.stop();});
      }catch(e){}
    }
  }
  const api={
    get on(){return playing;},
    start(){
      if(!SRC)return;if(!audio)init();
      clearInterval(fade);fade=0;seekStart();playing=true;setMusUI();
      if(canVol&&audio.volume<.05)audio.volume=0;
      audio.play().then(()=>{seekStart();ramp(VOL,()=>{fade=0;});}).catch(()=>{playing=false;setMusUI();});
    },
    stop(){
      playing=false;setMusUI();if(!audio)return;
      if(canVol)ramp(0,()=>{fade=0;audio.pause();});
      else{clearInterval(fade);fade=0;audio.pause();}
    },
    hide(h){if(!audio)return;if(h)audio.pause();else if(playing)audio.play().catch(()=>{});}
  };
  return api;
})();
document.addEventListener("visibilitychange",()=>Music.hide(document.hidden));
function setMusUI(){const on=Music.on;$("mus").setAttribute("aria-pressed",on);$("musT").textContent=on?"संगीत चालू":"संगीत बंद";$("wave").style.display=on?"":"none";}
$("mus").onclick=()=>{Music.on?Music.stop():Music.start();};
/* ===== Darwaze ===== */
const intro=$("intro"), vid=$("introVid"), skip=$("skipBtn");
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Hero ki animations (pankhudiyan, toran) darwaze khulne ke baad hi shuru: load fast, CPU free */
let heroOn=false;
function startHero(){
  if(heroOn)return;heroOn=true;
  /* Ganesh ji ki tasveer darwaze khulte waqt hi load (shuruaat mein page halka) */
  document.querySelectorAll("image[data-src]").forEach(i=>{i.setAttribute("href",i.dataset.src);i.removeAttribute("data-src");});
  if(!reducedMotion())initToran(".hero .garland");
  initPetals($("petals"));
  document.querySelector(".hero .garland")?.classList.remove("idle");
}
/* ===== Auto-scroll =====
   Darwaze khulne ke baad agar mehmaan khud scroll na kare to page bahut dheere neeche chalta hai.
   Screen par kahin bhi tap/click, wheel, touch ya key dabate hi ruk jaata hai.
   Button (music ke upar) se dobara chalu / band kar sakte hain. */
const AutoScroll=(()=>{
  const btn=$("asc"), sp=$("ascSp");
  const SPEEDS=[22,45,80];               // px per second: 1x bahut dheere, 2x, 3x
  let lvl=0,on=false,raf=0,last=0,y=0,armed=0,touched=false;
  const atEnd=()=>innerHeight+scrollY>=document.documentElement.scrollHeight-2;
  function ui(){
    btn.setAttribute("aria-pressed",on);$("ascT").textContent=on?"स्क्रॉल रोकें":"स्वतः स्क्रॉल";
    sp.hidden=!on;sp.textContent=(lvl+1)+"×";
  }
  sp.onclick=()=>{lvl=(lvl+1)%SPEEDS.length;ui();};
  function step(t){
    if(!on)return;
    if(!last){last=t;y=scrollY;}
    const dt=Math.min(t-last,100);last=t;
    if(Math.abs(scrollY-y)>3)y=scrollY;   // beech mein kisi link se jump hua to wahin se aage
    y+=SPEEDS[lvl]*dt/1000;
    window.scrollTo(0,y);
    if(atEnd()){stop();return;}
    raf=requestAnimationFrame(step);
  }
  /* html{scroll-behavior:smooth} chalte waqt band, warna har frame ka scroll atakta hai */
  const root=document.documentElement;
  function start(){if(on||atEnd())return;on=true;last=0;root.style.scrollBehavior="auto";ui();raf=requestAnimationFrame(step);}
  function stop(){clearTimeout(armed);armed=0;if(!on)return;on=false;cancelAnimationFrame(raf);root.style.scrollBehavior="";ui();}
  /* Mehmaan ka koi bhi haath lagte hi ruk jaaye (button khud apna kaam kare) */
  const user=e=>{touched=true;if(e.target.closest&&e.target.closest("#asc,#ascSp"))return;stop();};
  ["pointerdown","wheel","touchstart","keydown"].forEach(ev=>addEventListener(ev,user,{passive:true,capture:true}));
  btn.onclick=()=>{on?stop():start();};
  return{
    /* Darwaze khulne ke baad: thoda ruko, agar mehmaan ne kuch nahi kiya to dheere chalu */
    arm(delay){
      btn.hidden=false;touched=false;
      if(reducedMotion())return;
      const y0=scrollY;
      armed=setTimeout(()=>{armed=0;if(!touched&&Math.abs(scrollY-y0)<5)start();},delay);
    }
  };
})();
$("openBtn").onclick=()=>{
  document.body.classList.remove("intro-on");
  startHero();
  intro.classList.add("open");Music.start();setMusUI();skip.hidden=true;
  setTimeout(()=>{intro.classList.add("gone");document.body.style.overflow="";AutoScroll.arm(3500);},2000);
  setTimeout(()=>{intro.hidden=true;vid.pause();vid.removeAttribute("src");vid.load();},2700);
};
if(reduced){intro.hidden=true;document.body.classList.remove("intro-on");startHero();AutoScroll.arm(0);}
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
