(() => {
  const canvas = document.getElementById('halftone');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, frame = 0, last = 0, start = 0;
    let px = 0, py = 0, targetX = 0, targetY = 0;
    let pointerX = 0, pointerY = 0, pointerTargetX = 0, pointerTargetY = 0;
    let influence = 0, active = false, lastRipple = 0;
    const ripples = [];
    function resize() {
      const rect = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce.matches) draw(0);
    }
    function draw(time) {
      if (!w || !h) return;
      if (!start) start = time;
      const t = reduce.matches ? 0 : (time - start) * .00045;
      px += (targetX - px) * .045; py += (targetY - py) * .045;
      pointerX += (pointerTargetX - pointerX) * .16;
      pointerY += (pointerTargetY - pointerY) * .16;
      influence += ((active ? 1 : 0) - influence) * .09;
      const now = performance.now();
      while (ripples.length && now - ripples[0].time > 1400) ripples.shift();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#f4f4ef';
      const step = w < 600 ? 13 : 17;
      const cx = w * (.5 + px * .045), cy = h * (.46 + py * .04);
      for (let y = -step; y < h + step; y += step) {
        for (let x = -step; x < w + step; x += step) {
          const nx = (x - cx) / (w * .5), ny = (y - cy) / (h * .5);
          const radius = Math.sqrt(nx * nx + ny * ny * .72);
          const wave = Math.sin(nx * 4.5 + ny * 2.8 + t * 2);
          const bend = Math.cos(ny * 4 - nx * 2 - t * 1.3);
          let size = Math.max(0, Math.min(step * .71, (radius - .28) * step * .67 + wave * step * .16));
          let offsetX = 0, offsetY = 0;
          const dx = x - pointerX, dy = y - pointerY, distance = Math.hypot(dx, dy);
          const proximity = Math.max(0, 1 - distance / 260) * influence;
          if (distance > 0 && proximity > 0) {
            const push = Math.sin(distance * .065 - t * 9) * 15 * proximity;
            offsetX += dx / distance * push; offsetY += dy / distance * push;
            size *= 1 + proximity * .45;
          }
          for (const ripple of ripples) {
            const age = (now - ripple.time) / 1000;
            const rx = x - ripple.x, ry = y - ripple.y, d = Math.hypot(rx, ry);
            const ring = Math.max(0, 1 - Math.abs(d - age * 240) / 48) * (1 - age / 1.4);
            if (d > 0 && ring > 0) {
              const push = Math.cos((d - age * 240) * .09) * ring * 13;
              offsetX += rx / d * push; offsetY += ry / d * push;
            }
          }
          if (size < .7) continue;
          const xx = x + Math.sin(ny * 3.5 + t) * step * .32 + offsetX;
          const yy = y + bend * step * .33 + offsetY;
          ctx.save(); ctx.translate(xx, yy); ctx.rotate(wave * .12);
          ctx.fillRect(-size / 2, -size / 2, size, size); ctx.restore();
        }
      }
    }
    function tick(time) {
      if (document.hidden || reduce.matches) { frame = 0; return; }
      if (time - last > 32) { draw(time); last = time; }
      frame = requestAnimationFrame(tick);
    }
    function resume() { if (!frame && !document.hidden && !reduce.matches) frame = requestAnimationFrame(tick); }
    window.addEventListener('resize', resize, {passive:true});
    canvas.parentElement.addEventListener('pointermove', e => {
      if (reduce.matches || e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      pointerTargetX = e.clientX - r.left; pointerTargetY = e.clientY - r.top;
      if (!active) { pointerX = pointerTargetX; pointerY = pointerTargetY; }
      active = true;
      const now = performance.now();
      if (now - lastRipple > 100) {
        ripples.push({x:pointerTargetX, y:pointerTargetY, time:now});
        if (ripples.length > 8) ripples.shift();
        lastRipple = now;
      }
      targetX = (e.clientX - r.left) / r.width - .5;
      targetY = (e.clientY - r.top) / r.height - .5;
    }, {passive:true});
    canvas.parentElement.addEventListener('pointerleave', () => { targetX = targetY = 0; active = false; });
    canvas.parentElement.addEventListener('pointerdown', e => {
      if (reduce.matches) return;
      const r = canvas.getBoundingClientRect();
      ripples.push({x:e.clientX - r.left, y:e.clientY - r.top, time:performance.now()});
      if (ripples.length > 8) ripples.shift();
    }, {passive:true});
    document.addEventListener('visibilitychange', resume);
    reduce.addEventListener('change', () => { if (reduce.matches) draw(0); else resume(); });
    resize(); resume();
  }
  if (!reduce.matches && 'IntersectionObserver' in window) {
    const items = document.querySelectorAll('main > .section, main > .closing');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed'); observer.unobserve(entry.target);
        }
      });
    }, {threshold:.08});
    items.forEach(item => { item.classList.add('reveal-ready'); observer.observe(item); });
  }
})();
