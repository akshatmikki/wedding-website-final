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
/* Server ka HTML pehle se maujood: har second sirf badle hue ankde likho (poora HTML dobara nahi) */
const countEl=$("count"), nums=[...countEl.querySelectorAll("b")];
function tick(){
  const d=target-Date.now();
  if(d<=0){countEl.innerHTML='<div class="cu" style="flex:1"><b class="foil" style="font-size:30px">शुभ विवाह सम्पन्न</b><small>आशीर्वाद के लिए हार्दिक धन्यवाद</small></div>';return false;}
  const s=Math.floor(d/1000),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
  v.forEach((n,i)=>{const t=String(n).padStart(2,"0");if(nums[i]&&nums[i].textContent!==t)nums[i].textContent=t;});
  return true;
}
/* Tab chhupa ho to countdown nahi chalta (battery); wapas aate hi turant sahi samay */
let ct=0;
const runCount=()=>{clearInterval(ct);ct=0;if(document.hidden)return;if(tick())ct=setInterval(()=>{if(!tick()){clearInterval(ct);ct=0;}},1000);};
runCount();document.addEventListener("visibilitychange",runCount);

/* Jodi ki photos: section paas aane par hi download (shuruaat mein page halka) */
const loadImgs=root=>root.querySelectorAll("image[data-lazy]").forEach(i=>{i.setAttribute("href",i.dataset.lazy);i.removeAttribute("data-lazy");});
const lazySvgs=[...new Set([...document.querySelectorAll("image[data-lazy]")].map(i=>i.closest("svg")))];
if("IntersectionObserver" in window){
  const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){loadImgs(e.target);lio.unobserve(e.target);}}),{rootMargin:"800px 0px"});
  lazySvgs.forEach(s=>lio.observe(s));
}else loadImgs(document);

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

/* ===== Music (WEDDING.music in config.js) =====
   Do gaane: "intro" (Ganesh vandana) darwaze par, "main" darwaze khulne ke baad.
   Darwaze khulne ke holdAfterOpen second baad dono ka dheere crossfade hota hai (equal-power), jhatka nahi lagta.
   iPhone/iPad Safari par audio.volume read-only hai: wahan Web Audio (GainNode) se fade hota hai (iOS 17+);
   purane iOS par seedha switch. Lock screen / Control Center se play-pause karne par button bhi sync rehta hai. */
const Music=(()=>{
  const M=WEDDING.music||{};
  const VOL=.6, HOLD=(M.holdAfterOpen??8)*1000, XF=(M.crossfade??6)*1000;
  const probe=new Audio();probe.volume=.5;
  const canVol=Math.abs(probe.volume-.5)<.01;            // iOS: volume badalta hi nahi
  let ctx=null, playing=false, starting=false, userStopped=false, opened=false, xfTimer=0;
  const tracks={};

  function mk(name,cfg){
    if(!cfg||!cfg.file)return;
    const a=new Audio(), t={name,a,vol:0,fadeT:0,gain:null,start:cfg.start||0,seeked:false};
    a.preload=name==="intro"?"metadata":"none";          // poora gaana page load hone ke baad (neeche), doosra aur baad mein
    a.setAttribute("playsinline","");
    if(canVol)a.volume=0;
    /* Gaana start second se shuru ho (#t= par har browser bharosa nahi karta) */
    a.addEventListener("loadedmetadata",()=>seek(t));
    a.addEventListener("ended",()=>{a.currentTime=t.start;if(playing&&t===cur())a.play().catch(()=>{});});
    /* Bahar se (lock screen, headphone) pause/play hua to button bhi badle */
    a.addEventListener("pause",()=>{if(t===cur()&&!document.hidden&&!a.ended&&!t.fadeT)sync(false);});
    a.addEventListener("play",()=>{if(t===cur())sync(true);});
    a.src=cfg.file;
    tracks[name]=t;
  }
  mk("intro",M.intro||(M.file?{file:M.file,start:M.start}:null));   // purana {file,start} format bhi chale
  mk("main",M.main);
  /* Ganesh vandana fonts/CSS/photos ke baad download ho, taaki pehli screen jaldi dikhe */
  const warm=()=>{const t=tracks.intro;if(t&&t.a.preload!=="auto")t.a.preload="auto";};
  if(document.readyState==="complete")setTimeout(warm,300);else addEventListener("load",()=>setTimeout(warm,300),{once:true});
  let active=tracks.intro?"intro":"main";
  const cur=()=>tracks[active];

  function seek(t){
    if(t.seeked||!t.start)return;
    if(t.a.readyState>=1){try{t.a.currentTime=t.start;t.seeked=true;}catch(e){}}
  }
  function setLevel(t,v){t.vol=v;if(t.gain)t.gain.gain.value=v;else if(canVol)t.a.volume=v;}
  /* Equal-power fade: andar aata gaana sin curve, bahar jaata cos curve, beech mein awaaz dabti nahi */
  function fade(t,to,ms,done){
    clearInterval(t.fadeT);t.fadeT=0;
    if(!canVol&&!t.gain){setLevel(t,to);done&&done();return;}
    const from=t.vol, t0=performance.now(), up=to>from;
    t.fadeT=setInterval(()=>{
      const p=Math.min(1,(performance.now()-t0)/ms);
      const k=up?Math.sin(p*Math.PI/2):1-Math.cos(p*Math.PI/2);
      setLevel(t,from+(to-from)*k);
      if(p>=1){clearInterval(t.fadeT);t.fadeT=0;done&&done();}
    },40);
  }
  /* iOS 17+: Web Audio se volume control. audioSession "playback" taaki silent switch par bhi baje. */
  function ensureCtx(){
    if(canVol||ctx||!navigator.audioSession)return;
    try{
      navigator.audioSession.type="playback";
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      Object.values(tracks).forEach(t=>{
        const g=ctx.createGain();g.gain.value=t.vol;
        ctx.createMediaElementSource(t.a).connect(g).connect(ctx.destination);t.gain=g;
      });
    }catch(e){ctx=null;}
  }
  function sync(on){if(playing===on)return;playing=on;setMusUI();}

  function crossfade(){
    xfTimer=0;
    const from=tracks.intro, to=tracks.main;
    if(!from||!to||active==="main")return;
    active="main";
    if(!playing)return;                                   // band hai to bas agla gaana tayyar
    seek(to);setLevel(to,0);
    to.a.play().then(()=>{
      seek(to);
      if(!canVol&&!to.gain){from.a.pause();setLevel(to,VOL);return;}   // purana iOS: seedha switch
      fade(to,VOL,XF);
      fade(from,0,XF,()=>{if(active==="main")from.a.pause();});
    }).catch(()=>{active="intro";});                      // doosra gaana na chale to Ganesh vandana hi chalti rahe
  }
  function scheduleXf(){
    if(!opened||active!=="intro"||!tracks.main||xfTimer)return;
    xfTimer=setTimeout(crossfade,HOLD);
  }

  const api={
    get on(){return playing;},
    start(){
      const t=cur();if(!t)return;
      ensureCtx();ctx&&ctx.resume&&ctx.resume();
      userStopped=false;playing=true;starting=true;setMusUI();seek(t);
      if(t.vol<.05)setLevel(t,0);
      t.a.play().then(()=>{starting=false;seek(t);fade(t,VOL,1200);scheduleXf();})
        .catch(()=>{starting=false;playing=false;setMusUI();});
    },
    stop(){
      userStopped=true;playing=false;setMusUI();
      clearTimeout(xfTimer);xfTimer=0;
      Object.values(tracks).forEach(t=>{
        if(t.a.paused)return;
        if(canVol||t.gain)fade(t,0,700,()=>t.a.pause());else{setLevel(t,0);t.a.pause();}
      });
    },
    /* Mehmaan ka pehla tap/click: Ganesh vandana shuru, aur agla gaana background mein load */
    gesture(){
      if(tracks.main&&tracks.main.a.preload!=="auto"){tracks.main.a.preload="auto";tracks.main.a.load();}
      if(!playing&&!userStopped&&!starting)api.start();
    },
    /* Darwaze khule: gaana chal raha hai to thodi der baad crossfade */
    open(autoplay){
      opened=true;
      if(autoplay&&!playing&&!userStopped)api.start();else scheduleXf();
    },
    hide(h){
      Object.values(tracks).forEach(t=>{clearInterval(t.fadeT);t.fadeT=0;});
      if(h){Object.values(tracks).forEach(t=>t.a.pause());return;}
      if(!playing)return;
      /* Wapas aaye: sirf chalu gaana, beech ka crossfade poora kar do */
      Object.values(tracks).forEach(t=>{if(t!==cur())setLevel(t,0);});
      setLevel(cur(),VOL);cur().a.play().catch(()=>{});
    }
  };
  const ms=navigator.mediaSession;
  if(ms){
    try{
      if(window.MediaMetadata)ms.metadata=new MediaMetadata({title:document.title});
      ms.setActionHandler("play",()=>{api.start();});
      ms.setActionHandler("pause",()=>{api.stop();});
    }catch(e){}
  }
  /* Pehle tap par Ganesh vandana (browser bina tap ke awaaz nahi chalne dete). Music button khud sambhalta hai.
     Phone par awaaz ki ijaazat ungli uthane (touchend/click) par milti hai, touch shuru hone par nahi,
     isliye sab events sunte hain aur tab tak koshish karte hain jab tak gaana sach mein chal na jaaye. */
  const EVS=["pointerdown","pointerup","touchend","click","keydown"];
  const done=()=>EVS.forEach(ev=>removeEventListener(ev,first,true));
  const first=e=>{
    if(playing||userStopped){done();return;}
    if(e.target.closest&&e.target.closest("#mus"))return;
    api.gesture();
  };
  EVS.forEach(ev=>addEventListener(ev,first,true));
  /* Desktop Chrome kabhi kabhi bina tap ke bhi chalne deta hai: koshish karo (iOS par nahi, wahan tap zaroori) */
  if(canVol&&tracks.intro)queueMicrotask(()=>{if(!playing&&!userStopped)api.start();});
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
  intro.classList.add("open");Music.open(true);setMusUI();skip.hidden=true;
  setTimeout(()=>{intro.classList.add("gone");document.body.style.overflow="";AutoScroll.arm(3500);},2000);
  setTimeout(()=>{intro.hidden=true;vid.pause();vid.removeAttribute("src");vid.load();},2700);
};
if(reduced){intro.hidden=true;document.body.classList.remove("intro-on");startHero();AutoScroll.arm(0);Music.open(false);}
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
