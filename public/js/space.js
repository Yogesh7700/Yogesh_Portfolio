// Twinkling sky and hero solar system, drawn on canvas.
(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('reduce-motion');
  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);
  const fit = (c, w, h) => {
    const d = Math.min(devicePixelRatio || 1, 2), x = c.getContext('2d');
    c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    return x;
  };
  const dot = (x, px, py, r, fill) => { x.fillStyle = fill; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); };

  const sky = document.getElementById('sky'), system = document.getElementById('solarSystem');
  let sx, W, H, stars = [], galaxy = [], meteor = null;
  let ox, w, h, paused = false, clock = 0, last = 0;

  // The skills come from the toolkit list, so a new skill shows up here too.
  const skills = [...document.querySelectorAll('#skillsList .skill-chip')].map(el => el.textContent);
  system?.setAttribute('aria-label', `Skills orbiting a sun: ${skills.join(', ')}`);
  const colors = ['#8fd0ff', '#ffb627', '#ff9b72', '#b9b4f5'];

  function resize() {
    W = innerWidth; H = innerHeight; sx = fit(sky, W, H);
    stars = Array.from({ length: Math.min(420, W * H / 3500) }, () => ({
      x: rand(0, W), y: rand(0, H), r: rand(.4, 1.6), p: rand(0, TAU), s: rand(.6, 2.6),
      c: ['255,255,255', '255,214,130', '150,190,255'][Math.random() * 3 | 0]
    }));
    galaxy = Array.from({ length: 700 }, (_, i) => {
      const t = Math.random(), a = t * 9 + (i % 2) * Math.PI + rand(-.5, .5), r = t * Math.min(W * .22, 260);
      return [Math.cos(a) * r, Math.sin(a) * r * .36, rand(.3, 1.2), .55 - t * .4];
    });
    if (system) {
      w = system.clientWidth; h = system.clientHeight; ox = fit(system, w, h);
    }
  }

  function drawSky(t) {
    sx.clearRect(0, 0, W, H);
    sx.save(); sx.translate(W * .82, H * .2); sx.rotate(-.5);
    galaxy.forEach(([x, y, r, a]) => dot(sx, x, y, r, `rgba(190,205,255,${a})`));
    sx.restore();
    stars.forEach(s => {
      const a = still ? .7 : .15 + .85 * Math.pow((Math.sin(t * s.s + s.p) + 1) / 2, 2);
      const c = s.c;
      dot(sx, s.x, s.y, s.r, `rgba(${c},${a})`);
      if (s.r > 1.45) { sx.fillStyle = `rgba(${c},${a * .35})`; sx.fillRect(s.x - 5, s.y - .4, 10, .8); sx.fillRect(s.x - .4, s.y - 5, .8, 10); }
    });
    if (still) return;
    if (!meteor && Math.random() < .004) meteor = { x: rand(W * .3, W), y: rand(0, H * .4), life: 1 };
    if (meteor) {
      const g = sx.createLinearGradient(meteor.x, meteor.y, meteor.x + 90, meteor.y - 45);
      g.addColorStop(0, `rgba(255,255,255,${meteor.life})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      sx.strokeStyle = g; sx.lineWidth = 1.6; sx.beginPath(); sx.moveTo(meteor.x, meteor.y); sx.lineTo(meteor.x + 90, meteor.y - 45); sx.stroke();
      meteor.x -= 7; meteor.y += 3.5; meteor.life -= .016;
      if (meteor.life <= 0) meteor = null;
    }
  }

  function drawSystem() {
    ox.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, rx = w / 2 - 45, ry = Math.min(rx * .75, h / 2 - 20);

    // three orbits
    const rings = [.42, .71, 1];
    ox.strokeStyle = 'rgba(190,205,255,.22)';
    rings.forEach(f => { ox.beginPath(); ox.ellipse(cx, cy, rx * f, ry * f, 0, 0, TAU); ox.stroke(); });

    // sun
    const size = Math.min(42, w / 11);
    const glow = ox.createRadialGradient(cx, cy, size * .6, cx, cy, size * 2);
    glow.addColorStop(0, 'rgba(255,170,30,.6)');
    glow.addColorStop(1, 'rgba(255,110,0,0)');
    dot(ox, cx, cy, size * 2, glow);
    dot(ox, cx, cy, size, '#ffb627');
    ox.textAlign = 'center';
    ox.textBaseline = 'middle';
    ox.fillStyle = '#231400';
    ox.font = `700 ${size}px 'IBM Plex Sans', sans-serif`;
    ox.fillText('Y', cx, cy + 2);

    // skills take turns on the three orbits, evenly spaced on each one
    ox.font = `500 ${w < 420 ? 10 : 12}px 'IBM Plex Sans', sans-serif`;
    skills.forEach((name, i) => {
      const ring = i % 3;
      const onRing = Math.ceil((skills.length - ring) / 3);
      const angle = (Math.floor(i / 3) / onRing) * TAU + ring * 2 + clock * (.16 - ring * .045);
      const x = cx + Math.cos(angle) * rx * rings[ring];
      const y = cy + Math.sin(angle) * ry * rings[ring];
      const half = ox.measureText(name).width / 2 + 4;
      const textX = Math.max(half, Math.min(w - half, x));
      dot(ox, x, y, 4, colors[i % colors.length]);
      ox.fillStyle = 'rgba(5,8,22,.8)';
      ox.fillRect(textX - half, y + 7, half * 2, 17);
      ox.fillStyle = '#eef1ff';
      ox.fillText(name, textX, y + 16);
    });
  }

  function frame(ms) {
    const dt = Math.min((ms - last) / 1000, .05); last = ms;
    if (!paused && !still) clock += dt;
    drawSky(ms / 1000);
    if (system) drawSystem();
    if (!still) requestAnimationFrame(frame);
  }
  const redraw = () => { resize(); if (still) frame(0); };
  system?.addEventListener('pointerenter', () => paused = true);
  system?.addEventListener('pointerleave', () => paused = false);
  system?.addEventListener('pointercancel', () => paused = false);
  addEventListener('resize', redraw);
  resize(); requestAnimationFrame(frame);
  if (still) document.fonts?.ready.then(() => frame(0));
})();
