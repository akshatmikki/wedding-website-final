/* Girti hui pankhudiyan: gulab aur genda, 3D mein palat-ti hui (canvas). */

function sprite(draw, size = 96) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d");
  x.translate(size / 2, size / 2);
  draw(x, size / 2 - 4);
  return c;
}

/* Gulab ki pankhudi: neeche patli aur halki, upar chaudi aur gehri */
function rose(edge, mid, base, back) {
  const mk = (dark) => sprite((x, r) => {
    const w = r * .82, h = r;
    x.beginPath();
    x.moveTo(0, h * .95);
    x.bezierCurveTo(-w * .55, h * .55, -w * 1.05, -h * .05, -w * .7, -h * .62);
    x.bezierCurveTo(-w * .45, -h * .98, -w * .12, -h * .92, 0, -h * .72);
    x.bezierCurveTo(w * .12, -h * .92, w * .45, -h * .98, w * .7, -h * .62);
    x.bezierCurveTo(w * 1.05, -h * .05, w * .55, h * .55, 0, h * .95);
    const g = x.createRadialGradient(0, h * .8, 0, 0, -h * .1, h * 1.3);
    g.addColorStop(0, dark ? back : base); g.addColorStop(.45, mid); g.addColorStop(1, edge);
    x.fillStyle = g; x.fill();
    // halki si chamak aur nas (vein)
    const s = x.createLinearGradient(-w, -h, w, h);
    s.addColorStop(0, "rgba(255,255,255,.28)"); s.addColorStop(.5, "rgba(255,255,255,0)"); s.addColorStop(1, "rgba(0,0,0,.25)");
    x.fillStyle = s; x.fill();
    x.strokeStyle = "rgba(255,255,255,.18)"; x.lineWidth = 1.2;
    x.beginPath(); x.moveTo(0, h * .85); x.quadraticCurveTo(w * .08, 0, 0, -h * .6); x.stroke();
  });
  return [mk(false), mk(true)];
}

/* Genda ki pankhudi: chhoti, kinaare pe jhaalardaar */
function marigold(edge, base) {
  const mk = (dark) => sprite((x, r) => {
    const w = r * .7, h = r;
    x.beginPath();
    x.moveTo(0, h * .9);
    x.bezierCurveTo(-w * .5, h * .5, -w, -h * .2, -w * .85, -h * .55);
    for (let i = 0; i < 5; i++) {                 // jhaalar (frill)
      const a = -w * .85 + (i + .5) * (w * 1.7 / 5), b = -w * .85 + (i + 1) * (w * 1.7 / 5);
      x.quadraticCurveTo(a, -h * (.95 + (i % 2) * .08), b, -h * .58);
    }
    x.bezierCurveTo(w, -h * .2, w * .5, h * .5, 0, h * .9);
    const g = x.createLinearGradient(0, h, 0, -h);
    g.addColorStop(0, dark ? edge : base); g.addColorStop(1, dark ? base : edge);
    x.fillStyle = g; x.fill();
    x.strokeStyle = "rgba(120,50,0,.25)"; x.lineWidth = 1; x.stroke();
  });
  return [mk(false), mk(true)];
}

export function initPetals(canvas) {
  if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const host = canvas.parentElement, ctx = canvas.getContext("2d");
  const kinds = [
    rose("#8E0F24", "#C21E3A", "#F7B8C2", "#E8A0AE"),   // gehra laal gulab
    rose("#B0203F", "#E0567A", "#FFD9E1", "#F3BFCB"),   // gulabi
    rose("#8E0F24", "#C21E3A", "#F7B8C2", "#E8A0AE"),
    marigold("#E8650A", "#FFB648"),                      // narangi genda
    marigold("#E9A80C", "#FFE27A")                       // peela genda
  ];
  let W = 0, H = 0, dpr = 1;
  const fit = () => {
    const r = host.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
  };
  fit(); addEventListener("resize", fit);

  const mk = (top) => {
    const z = .45 + Math.random() * .8;               // gehrai: door = chhota, dheema, halka
    const k = Math.random() * kinds.length | 0;
    return {
      x: Math.random() * W, y: top ? -30 : Math.random() * H, z, k,
      s: (k > 2 ? 9 : 13) * z + Math.random() * 4,
      vy: (.35 + Math.random() * .5) * z + .15,
      sw: Math.random() * 6.28, sws: .008 + Math.random() * .012, amp: .4 + Math.random() * .8,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * .025,
      f: Math.random() * 6.28, vf: .02 + Math.random() * .035,
      a: Math.min(1, .45 + z * .5)
    };
  };
  const count = W < 600 ? 18 : 30;
  const P = Array.from({ length: count }, () => mk(false)).sort((a, b) => a.z - b.z);

  /* Hero dikh nahi raha ya tab chhupa hai: animation band (battery + smoothness) */
  let visible = true, raf = 0;
  const bokeh = host.querySelector(".bokeh");
  const sync = () => {
    const on = visible && !document.hidden;
    bokeh && bokeh.classList.toggle("paused", !on);
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  };
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(host);
  document.addEventListener("visibilitychange", sync);

  let last = performance.now();
  function frame(now) {
    if (!visible || document.hidden) { raf = 0; return; }
    const dt = Math.min(3, (now - last) / 16.7); last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const wind = Math.sin(now / 4000) * .35;            // halki hawa
    for (const p of P) {
      p.sw += p.sws * dt; p.f += p.vf * dt; p.r += p.vr * dt;
      p.y += p.vy * dt;
      p.x += (Math.sin(p.sw) * p.amp + wind * p.z) * dt;
      if (p.y > H + 30 || p.x < -40 || p.x > W + 40) Object.assign(p, mk(true));
      const flip = Math.cos(p.f), spr = kinds[p.k][flip < 0 ? 1 : 0];
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r + Math.sin(p.sw) * .4);
      ctx.scale(Math.max(.12, Math.abs(flip)), 1);       // palatne ka 3D effect
      ctx.globalAlpha = p.a;
      ctx.drawImage(spr, -p.s, -p.s, p.s * 2, p.s * 2);
      ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
}
