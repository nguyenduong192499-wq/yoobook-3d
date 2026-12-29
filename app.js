(() => {
  'use strict';

  const MODELS = window.YOOBOOK_MODELS;
  if (!MODELS) return;

  // ============================================================
  // 1. Theme Toggle & Live Region Announcer
  // ============================================================
  const liveStatus = document.getElementById('live-status');
  function announce(msg) {
    liveStatus.textContent = '';
    requestAnimationFrame(() => { liveStatus.textContent = msg; });
  }

  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const savedTheme = localStorage.getItem('yoobook_theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    themeIcon.textContent = '☀️';
  }

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    const isDark = document.documentElement.classList.contains('dark');
    return {
      bg: cs.getPropertyValue('--bg').trim(),
      fg: cs.getPropertyValue('--fg').trim(),
      muted: cs.getPropertyValue('--muted').trim(),
      primary: cs.getPropertyValue('--primary').trim(),
      card: cs.getPropertyValue('--surface').trim(),
      border: cs.getPropertyValue('--border').trim(),
      isDark
    };
  }
  let theme = getThemeColors();

  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    themeIcon.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('yoobook_theme', isDark ? 'dark' : 'light');
    theme = getThemeColors();
    announce(isDark ? 'Đã chuyển sang chế độ tối' : 'Đã chuyển sang chế độ sáng');
  });

  // ============================================================
  // 2. Native <dialog> Light-Dismiss Fallback (Modern Web Guidance)
  // ============================================================
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dialog)) dialog.close(); });
    }
  }

  document.querySelectorAll('[data-close-dialog]').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('dialog')?.close());
  });

  const authDialog = document.getElementById('auth-dialog');
  const assignDialog = document.getElementById('assign-dialog');
  const openAuthBtn = document.getElementById('open-auth-btn');

  const savedUser = localStorage.getItem('yoobook_user');
  if (savedUser) openAuthBtn.textContent = savedUser;

  openAuthBtn.addEventListener('click', () => authDialog.showModal());
  document.getElementById('open-assign-btn').addEventListener('click', () => assignDialog.showModal());

  authDialog.addEventListener('close', () => {
    if (authDialog.returnValue === 'confirm') {
      const email = document.getElementById('auth-email').value.trim();
      const name = email.split('@')[0];
      localStorage.setItem('yoobook_user', name);
      openAuthBtn.textContent = name;
      announce('Đã đăng nhập thành công với tài khoản ' + email);
    }
    authDialog.returnValue = '';
  });

  // ============================================================
  // 3. Custom HTML5 Canvas 3D Engine (12 THCS & THPT Models)
  // ============================================================
  const canvas = document.getElementById('stage3d');
  const ctx = canvas.getContext('2d');

  let activeModel = 'solar';
  let activeLevel = 'all';
  let rotX = 0.42;
  let rotY = 0.5;
  let velX = 0;
  let velY = 0.004;
  let zoom = 1.0;
  let explode = 0;
  let xray = false;
  let selectedPartIdx = 0;
  let tourActive = false;
  let tourStep = 0;
  let tourTimer = null;
  let targetCam = null;
  let projectedHotspots = [];
  let time = 0;
  let dragging = false;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', () => { resizeCanvas(); resizeOhmCanvas(); });
  resizeCanvas();

  function project(x, y, z, w, h) {
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    const fov = Math.min(w, h) * 0.92 * zoom;
    const scale = fov / (420 + z2);
    return { sx: w * 0.5 + x1 * scale, sy: h * 0.5 + y2 * scale, scale, z: z2 };
  }

  function drawSphere(sx, sy, r, baseColor, hiColor, alpha = 1) {
    if (r < 0.8) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (xray) {
      ctx.strokeStyle = baseColor;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(sx, sy, r, r * 0.35, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return;
    }
    const grad = ctx.createRadialGradient(sx - r * 0.32, sy - r * 0.32, r * 0.08, sx, sy, r);
    grad.addColorStop(0, hiColor || '#ffffff');
    grad.addColorStop(0.45, baseColor);
    grad.addColorStop(1, '#090d16');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw3DOrbit(radius, w, h, color, tiltX = 0, tiltZ = 0, offsetY = 0) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      let x = Math.cos(a) * radius;
      let y = 0;
      let z = Math.sin(a) * radius;
      // Tilt around X then Z
      const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
      const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
      const x2 = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
      const y2 = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ) + offsetY;
      const p = project(x2, y2, z1, w, h);
      if (i === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawBond(p1, p2, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.5, width);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p1.sx, p1.sy);
    ctx.lineTo(p2.sx, p2.sy);
    ctx.stroke();
    ctx.restore();
  }

  function renderScene() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    if (targetCam) {
      rotX += (targetCam.rx - rotX) * 0.08;
      rotY += (targetCam.ry - rotY) * 0.08;
      zoom += (targetCam.zoom - zoom) * 0.08;
      if (Math.abs(targetCam.rx - rotX) < 0.005 && Math.abs(targetCam.ry - rotY) < 0.005) targetCam = null;
    } else if (!dragging) {
      rotY += velY;
      rotX += velX;
      velX *= 0.92;
      if (Math.abs(velY) > 0.003) velY *= 0.96;
    }
    rotX = Math.max(-1.25, Math.min(1.25, rotX));

    const items = [];
    const hotspots = [];
    const exp = explode / 100;

    // 1. SOLAR SYSTEM (THCS)
    if (activeModel === 'solar') {
      ctx.save();
      ctx.fillStyle = theme.isDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.12)';
      for (let i = 0; i < 42; i++) ctx.fillRect((i * 97.3) % w, (i * 53.7) % h, 1.5, 1.5);
      ctx.restore();

      const planets = [
        { r: 44, size: 5.5, speed: 1.5, color: '#94a3b8', hi: '#e2e8f0', partIdx: -1 },
        { r: 68, size: 7.5, speed: 1.1, color: '#f59e0b', hi: '#fef3c7', partIdx: -1 },
        { r: 98, size: 9, speed: 0.78, color: '#2563eb', hi: '#93c5fd', partIdx: 1, moon: true },
        { r: 128, size: 7, speed: 0.58, color: '#dc2626', hi: '#fca5a5', partIdx: 2 },
        { r: 164, size: 15, speed: 0.36, color: '#d97706', hi: '#fde68a', partIdx: 3 },
        { r: 204, size: 12.5, speed: 0.25, color: '#eab308', hi: '#fef9c3', partIdx: 4, rings: true }
      ];
      const orbitColor = theme.isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)';
      planets.forEach(pl => draw3DOrbit(pl.r * (1 + exp * 0.45), w, h, orbitColor));

      const sunP = project(0, 0, 0, w, h);
      items.push({
        z: sunP.z,
        draw: () => {
          if (!xray) {
            const glow = ctx.createRadialGradient(sunP.sx, sunP.sy, 8 * sunP.scale, sunP.sx, sunP.sy, 46 * sunP.scale);
            glow.addColorStop(0, 'rgba(251,191,36,0.55)');
            glow.addColorStop(1, 'rgba(251,191,36,0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(sunP.sx, sunP.sy, 46 * sunP.scale, 0, Math.PI * 2);
            ctx.fill();
          }
          drawSphere(sunP.sx, sunP.sy, 24 * sunP.scale, '#f59e0b', '#fef9c3');
        }
      });
      hotspots.push({ idx: 0, sx: sunP.sx, sy: sunP.sy - 26 * sunP.scale, z: sunP.z });

      planets.forEach((pl, i) => {
        const rad = pl.r * (1 + exp * 0.45);
        const ang = time * pl.speed + i * 1.15;
        const px = Math.cos(ang) * rad, pz = Math.sin(ang) * rad, py = exp * (i % 2 === 0 ? -18 : 18);
        const p = project(px, py, pz, w, h);
        items.push({
          z: p.z,
          draw: () => {
            if (pl.rings) {
              ctx.save();
              ctx.strokeStyle = 'rgba(234,179,8,0.65)';
              ctx.lineWidth = Math.max(1.5, 3.2 * p.scale);
              ctx.beginPath();
              ctx.ellipse(p.sx, p.sy, pl.size * 2.1 * p.scale, pl.size * 0.72 * p.scale, -0.3, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }
            drawSphere(p.sx, p.sy, pl.size * p.scale, pl.color, pl.hi);
            if (pl.moon) {
              const mp = project(px + Math.cos(time * 3.5) * 18, py - 3, pz + Math.sin(time * 3.5) * 18, w, h);
              drawSphere(mp.sx, mp.sy, 2.8 * mp.scale, '#cbd5e1', '#ffffff');
            }
          }
        });
        if (pl.partIdx >= 0) hotspots.push({ idx: pl.partIdx, sx: p.sx, sy: p.sy - (pl.size + 10) * p.scale, z: p.z });
      });

    // 2. EARTH GEOLOGICAL LAYERS (THCS)
    } else if (activeModel === 'earth') {
      const layers = [
        { r: 108, dx: -110 * exp, color: '#2563eb', hi: '#93c5fd', alpha: exp > 0.05 ? 0.85 : 0.42, partIdx: 3, crust: true },
        { r: 84, dx: -36 * exp, color: '#ea580c', hi: '#fdba74', alpha: exp > 0.05 ? 0.92 : 0.62, partIdx: 2 },
        { r: 54, dx: 42 * exp, color: '#f59e0b', hi: '#fde68a', alpha: 0.92, partIdx: 1 },
        { r: 28, dx: 112 * exp, color: '#fef08a', hi: '#ffffff', alpha: 1.0, partIdx: 0 }
      ];
      layers.forEach(l => {
        const p = project(l.dx, 0, 0, w, h);
        items.push({
          z: p.z + (exp < 0.05 ? l.r : 0),
          draw: () => {
            drawSphere(p.sx, p.sy, l.r * p.scale, l.color, l.hi, xray ? 0.85 : l.alpha);
            if (l.crust && !xray) {
              // Subtle green continent patches
              ctx.save();
              ctx.fillStyle = 'rgba(22, 163, 74, 0.55)';
              ctx.beginPath();
              ctx.ellipse(p.sx - 24 * p.scale, p.sy - 18 * p.scale, 28 * p.scale, 16 * p.scale, 0.4, 0, Math.PI * 2);
              ctx.ellipse(p.sx + 26 * p.scale, p.sy + 14 * p.scale, 22 * p.scale, 14 * p.scale, -0.3, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
        });
        hotspots.push({ idx: l.partIdx, sx: p.sx, sy: p.sy - (l.r + 6) * p.scale, z: p.z });
      });

    // 3. ANIMAL CELL (THCS)
    } else if (activeModel === 'cell') {
      const organelles = [
        { x: 0, y: 0, z: 0, r: 36, color: '#2563eb', hi: '#93c5fd', partIdx: 0 },
        { x: 64, y: -22, z: 32, r: 17, color: '#ea580c', hi: '#fdba74', partIdx: 1 },
        { x: -58, y: 34, z: -28, r: 15, color: '#ea580c', hi: '#fdba74', partIdx: -1 },
        { x: -62, y: -28, z: 36, r: 18, color: '#0d9488', hi: '#99f6e4', partIdx: 3 },
        { x: 46, y: 42, z: -38, r: 16, color: '#0284c7', hi: '#bae6fd', partIdx: 4 },
        { x: -18, y: -56, z: -34, r: 10, color: '#16a34a', hi: '#bbf7d0', partIdx: -1 },
        { x: 24, y: -48, z: 46, r: 9, color: '#16a34a', hi: '#bbf7d0', partIdx: -1 }
      ];
      const center = project(0, 0, 0, w, h);
      const memR = (118 + exp * 26) * center.scale;
      items.push({
        z: 180,
        draw: () => {
          ctx.save();
          ctx.strokeStyle = theme.isDark ? 'rgba(56,189,248,0.45)' : 'rgba(14,165,233,0.55)';
          ctx.fillStyle = theme.isDark ? 'rgba(56,189,248,0.09)' : 'rgba(14,165,233,0.08)';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(center.sx, center.sy, memR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      });
      hotspots.push({ idx: 2, sx: center.sx + memR * 0.72, sy: center.sy - memR * 0.62, z: 0 });

      organelles.forEach(o => {
        const mult = 1 + exp * 0.85;
        const p = project(o.x * mult, o.y * mult, o.z * mult, w, h);
        items.push({
          z: p.z,
          draw: () => {
            drawSphere(p.sx, p.sy, o.r * p.scale, o.color, o.hi);
            if (o.partIdx === 0 && !xray) drawSphere(p.sx + 6 * p.scale, p.sy - 4 * p.scale, 11 * p.scale, '#1e3a8a', '#60a5fa', 0.9);
          }
        });
        if (o.partIdx >= 0) hotspots.push({ idx: o.partIdx, sx: p.sx, sy: p.sy - (o.r + 8) * p.scale, z: p.z });
      });

    // 4. PLANT CELL (THCS)
    } else if (activeModel === 'plant_cell') {
      // 3D Hexagonal prism cellulose cell wall
      const R = 115 + exp * 30;
      const H = 48 + exp * 18;
      const topPts = [], botPts = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        topPts.push(project(Math.cos(a) * R, -H, Math.sin(a) * R, w, h));
        botPts.push(project(Math.cos(a) * R, H, Math.sin(a) * R, w, h));
      }
      items.push({
        z: 190,
        draw: () => {
          ctx.save();
          ctx.strokeStyle = '#15803d';
          ctx.fillStyle = 'rgba(34, 197, 94, 0.08)';
          ctx.lineWidth = 2.6;
          [topPts, botPts].forEach(ring => {
            ctx.beginPath();
            ring.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy));
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
          for (let i = 0; i < 6; i++) drawBond(topPts[i], botPts[i], 2.2, '#15803d');
          ctx.restore();
        }
      });
      hotspots.push({ idx: 0, sx: topPts[0].sx, sy: topPts[0].sy - 10, z: topPts[0].z });

      const parts = [
        { x: -16, y: 4, z: 0, r: 48, color: '#0ea5e9', hi: '#bae6fd', alpha: 0.78, partIdx: 1 }, // Giant Vacuole
        { x: 52, y: -12, z: 22, r: 24, color: '#2563eb', hi: '#93c5fd', alpha: 1, partIdx: 3 }, // Nucleus
        { x: 46, y: 26, z: -32, r: 15, color: '#16a34a', hi: '#86efac', alpha: 1, partIdx: 2 }, // Chloroplast 1
        { x: -56, y: -22, z: 36, r: 14, color: '#16a34a', hi: '#86efac', alpha: 1, partIdx: -1 },
        { x: 18, y: -32, z: -48, r: 13, color: '#16a34a', hi: '#86efac', alpha: 1, partIdx: -1 }
      ];
      parts.forEach(o => {
        const m = 1 + exp * 0.7;
        const p = project(o.x * m, o.y * m, o.z * m, w, h);
        items.push({ z: p.z, draw: () => drawSphere(p.sx, p.sy, o.r * p.scale, o.color, o.hi, xray ? 0.8 : o.alpha) });
        if (o.partIdx >= 0) hotspots.push({ idx: o.partIdx, sx: p.sx, sy: p.sy - (o.r + 8) * p.scale, z: p.z });
      });

    // 5. HUMAN HEART (THCS)
    } else if (activeModel === 'heart') {
      const beat = 1 + Math.pow(Math.max(0, Math.sin(time * 4.5)), 6) * 0.085;
      const sep = exp * 46;
      const chambers = [
        { x: 28 + sep, y: 26 + sep * 0.4, z: 12, r: 42 * beat, color: '#dc2626', hi: '#fca5a5', partIdx: 0 },
        { x: 38 + sep, y: -32 - sep * 0.4, z: -8, r: 30 * beat, color: '#ef4444', hi: '#fecaca', partIdx: 1 },
        { x: -30 - sep, y: 24 + sep * 0.4, z: 18, r: 37 * beat, color: '#2563eb', hi: '#93c5fd', partIdx: 2 },
        { x: -38 - sep, y: -30 - sep * 0.4, z: -4, r: 28 * beat, color: '#3b82f6', hi: '#bfdbfe', partIdx: -1 },
        { x: 8, y: -82 - sep * 0.6, z: 0, r: 20, color: '#b91c1c', hi: '#f87171', partIdx: 3 }
      ];
      for (let i = 0; i < 12; i++) {
        const t = (time * 0.9 + i / 12) % 1;
        const isOxy = i % 2 === 0;
        const bp = project((isOxy ? 26 : -26) + Math.sin(t * Math.PI * 2) * 14, 60 - t * 140, Math.cos(t * Math.PI * 2) * 24, w, h);
        items.push({ z: bp.z - 25, draw: () => drawSphere(bp.sx, bp.sy, 4.2 * bp.scale, isOxy ? '#ef4444' : '#3b82f6', '#ffffff', 0.9) });
      }
      chambers.forEach(c => {
        const p = project(c.x, c.y, c.z, w, h);
        items.push({ z: p.z, draw: () => drawSphere(p.sx, p.sy, c.r * p.scale, c.color, c.hi, xray ? 0.85 : 0.96) });
        if (c.partIdx >= 0) hotspots.push({ idx: c.partIdx, sx: p.sx, sy: p.sy - (c.r + 8) * p.scale, z: p.z });
      });

    // 6. DIGESTIVE SYSTEM (THCS)
    } else if (activeModel === 'digestive') {
      const m = 1 + exp * 0.5;
      const organs = [
        { x: 0, y: -96 * m, z: 0, r: 14, color: '#fb7185', hi: '#ffe4e6', partIdx: 0 }, // Esophagus top
        { x: 0, y: -62 * m, z: 4, r: 13, color: '#fb7185', hi: '#ffe4e6', partIdx: -1 },
        { x: 30 * m, y: -22 * m, z: 16, r: 30, color: '#e11d48', hi: '#fda4af', partIdx: 1 }, // Stomach
        { x: -42 * m, y: -32 * m, z: 10, r: 32, color: '#9f1239', hi: '#f43f5e', partIdx: 2 }, // Liver
        { x: 0, y: 34 * m, z: 18, r: 28, color: '#f97316', hi: '#fed7aa', partIdx: 3 }, // Small Intestine
        { x: -44 * m, y: 42 * m, z: -12, r: 20, color: '#b45309', hi: '#fde68a', partIdx: 4 }, // Large Intestine left
        { x: 44 * m, y: 42 * m, z: -12, r: 20, color: '#b45309', hi: '#fde68a', partIdx: -1 },
        { x: 0, y: 78 * m, z: -10, r: 16, color: '#b45309', hi: '#fde68a', partIdx: -1 }
      ];
      // Esophagus tube & animated food bolus
      const pTop = project(0, -108 * m, 0, w, h);
      const pStom = project(30 * m, -22 * m, 16, w, h);
      items.push({ z: 20, draw: () => drawBond(pTop, pStom, 8 * pTop.scale, '#fda4af') });

      const tBolus = (time * 0.5) % 1;
      const bx = Math.sin(tBolus * Math.PI * 3) * 24;
      const by = -100 + tBolus * 180;
      const bp = project(bx, by, 26, w, h);
      items.push({ z: bp.z - 30, draw: () => drawSphere(bp.sx, bp.sy, 6 * bp.scale, '#facc15', '#ffffff') });

      organs.forEach(o => {
        const p = project(o.x, o.y, o.z, w, h);
        items.push({ z: p.z, draw: () => drawSphere(p.sx, p.sy, o.r * p.scale, o.color, o.hi) });
        if (o.partIdx >= 0) hotspots.push({ idx: o.partIdx, sx: p.sx, sy: p.sy - (o.r + 8) * p.scale, z: p.z });
      });

    // 7. BOHR ATOM & ELECTRON SHELLS (THPT)
    } else if (activeModel === 'atom') {
      const shells = [
        { r: 58 * (1 + exp * 0.35), tiltX: 0.4, tiltZ: 0.2, speed: 2.2, count: 2, partIdx: 1 },
        { r: 96 * (1 + exp * 0.45), tiltX: -0.6, tiltZ: 0.9, speed: 1.4, count: 4, partIdx: 2 },
        { r: 136 * (1 + exp * 0.55), tiltX: 0.9, tiltZ: -0.6, speed: 0.9, count: 3, partIdx: 3 }
      ];
      const orbitColor = theme.isDark ? 'rgba(56,189,248,0.3)' : 'rgba(29,78,216,0.22)';
      shells.forEach(sh => draw3DOrbit(sh.r, w, h, orbitColor, sh.tiltX, sh.tiltZ));

      // Clustered Nucleus (Protons + Neutrons)
      const nucleons = [
        { x: 0, y: 0, z: 0, c: '#dc2626' }, { x: 10, y: 6, z: 5, c: '#64748b' },
        { x: -10, y: 5, z: -6, c: '#dc2626' }, { x: 4, y: -10, z: 6, c: '#64748b' },
        { x: -5, y: -7, z: 9, c: '#dc2626' }, { x: 7, y: 4, z: -9, c: '#64748b' }
      ];
      nucleons.forEach((n, idx) => {
        const mult = 1 + exp * 1.4;
        const p = project(n.x * mult, n.y * mult, n.z * mult, w, h);
        items.push({ z: p.z, draw: () => drawSphere(p.sx, p.sy, 11 * p.scale, n.c, '#ffffff') });
        if (idx === 0) hotspots.push({ idx: 0, sx: p.sx, sy: p.sy - 24 * p.scale, z: p.z });
      });

      // Orbiting electrons
      shells.forEach(sh => {
        for (let i = 0; i < sh.count; i++) {
          const a = time * sh.speed + (i / sh.count) * Math.PI * 2;
          const x = Math.cos(a) * sh.r, z = Math.sin(a) * sh.r;
          const y1 = -z * Math.sin(sh.tiltX), z1 = z * Math.cos(sh.tiltX);
          const x2 = x * Math.cos(sh.tiltZ) - y1 * Math.sin(sh.tiltZ);
          const y2 = x * Math.sin(sh.tiltZ) + y1 * Math.cos(sh.tiltZ);
          const p = project(x2, y2, z1, w, h);
          items.push({ z: p.z, draw: () => drawSphere(p.sx, p.sy, 6.5 * p.scale, '#0ea5e9', '#e0f2fe') });
          if (i === 0) hotspots.push({ idx: sh.partIdx, sx: p.sx, sy: p.sy - 14 * p.scale, z: p.z });
        }
      });

    // 8. METHANE MOLECULE CH4 (THPT)
    } else if (activeModel === 'molecule') {
      const d = 88 * (1 + exp * 0.55);
      const k = d / Math.sqrt(3);
      const atoms = [
        { x: 0, y: 0, z: 0, r: 28, color: '#334155', hi: '#cbd5e1', label: 'C', partIdx: 0 },
        { x: k, y: k, z: k, r: 18, color: '#0ea5e9', hi: '#e0f2fe', label: 'H', partIdx: 1 },
        { x: k, y: -k, z: -k, r: 18, color: '#0ea5e9', hi: '#e0f2fe', label: 'H', partIdx: -1 },
        { x: -k, y: k, z: -k, r: 18, color: '#0ea5e9', hi: '#e0f2fe', label: 'H', partIdx: -1 },
        { x: -k, y: -k, z: k, r: 18, color: '#0ea5e9', hi: '#e0f2fe', label: 'H', partIdx: -1 }
      ];
      const p0 = project(0, 0, 0, w, h);
      draw3DOrbit(d * 1.15, w, h, theme.isDark ? 'rgba(56,189,248,0.25)' : 'rgba(14,165,233,0.22)');
      hotspots.push({ idx: 3, sx: p0.sx - d * 0.85 * p0.scale, sy: p0.sy + 35 * p0.scale, z: 20 });

      atoms.forEach((a, idx) => {
        const p = project(a.x, a.y, a.z, w, h);
        if (idx > 0) {
          items.push({ z: (p.z + p0.z) / 2 + 1, draw: () => drawBond(p0, p, 6 * p.scale, theme.isDark ? '#94a3b8' : '#475569') });
          if (idx === 2) hotspots.push({ idx: 2, sx: (p0.sx + p.sx) / 2, sy: (p0.sy + p.sy) / 2, z: (p0.z + p.z) / 2 });
        }
        items.push({
          z: p.z,
          draw: () => {
            drawSphere(p.sx, p.sy, a.r * p.scale, a.color, a.hi);
            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.font = `700 ${Math.max(11, Math.round(14 * p.scale))}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(a.label, p.sx, p.sy);
            ctx.restore();
          }
        });
        if (a.partIdx >= 0) hotspots.push({ idx: a.partIdx, sx: p.sx, sy: p.sy - (a.r + 10) * p.scale, z: p.z });
      });

    // 9. BENZENE RING C6H6 (THPT)
    } else if (activeModel === 'benzene') {
      const rC = 76;
      const rH = 128 + exp * 30;
      const piOffset = 28 + exp * 48;
      // Upper and lower delocalized pi-electron rings
      draw3DOrbit(rC * 0.88, w, h, 'rgba(245, 158, 11, 0.75)', 0, 0, -piOffset);
      draw3DOrbit(rC * 0.88, w, h, 'rgba(245, 158, 11, 0.75)', 0, 0, piOffset);
      const piPin = project(rC * 0.88, -piOffset, 0, w, h);
      hotspots.push({ idx: 1, sx: piPin.sx, sy: piPin.sy - 12, z: piPin.z });

      const cPts = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const pc = project(Math.cos(a) * rC, 0, Math.sin(a) * rC, w, h);
        const ph = project(Math.cos(a) * rH, 0, Math.sin(a) * rH, w, h);
        cPts.push(pc);
        items.push({ z: (pc.z + ph.z) / 2 + 1, draw: () => drawBond(pc, ph, 4.5 * pc.scale, theme.muted) });
        items.push({
          z: pc.z,
          draw: () => {
            drawSphere(pc.sx, pc.sy, 18 * pc.scale, '#334155', '#cbd5e1');
            ctx.fillStyle = '#fff'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('C', pc.sx, pc.sy);
          }
        });
        items.push({
          z: ph.z,
          draw: () => {
            drawSphere(ph.sx, ph.sy, 12 * ph.scale, '#0ea5e9', '#e0f2fe');
            ctx.fillStyle = '#fff'; ctx.font = '700 10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('H', ph.sx, ph.sy);
          }
        });
        if (i === 0) hotspots.push({ idx: 0, sx: pc.sx, sy: pc.sy - 24 * pc.scale, z: pc.z });
        if (i === 2) hotspots.push({ idx: 2, sx: ph.sx, sy: ph.sy - 18 * ph.scale, z: ph.z });
      }
      for (let i = 0; i < 6; i++) {
        const p1 = cPts[i], p2 = cPts[(i + 1) % 6];
        items.push({ z: (p1.z + p2.z) / 2 + 1, draw: () => drawBond(p1, p2, 5.5 * p1.scale, theme.isDark ? '#cbd5e1' : '#334155') });
      }

    // 10. DNA DOUBLE HELIX (THPT)
    } else if (activeModel === 'dna') {
      const steps = 14;
      const rad = 52;
      const unzip = exp * 58;
      let prev1 = null, prev2 = null;
      for (let i = 0; i < steps; i++) {
        const y = -125 + (i / (steps - 1)) * 250;
        const a = i * 0.58 + time * 0.7;
        const isAT = i % 2 === 0;
        const x1 = Math.cos(a) * rad - unzip, z1 = Math.sin(a) * rad;
        const x2 = Math.cos(a + Math.PI) * rad + unzip, z2 = Math.sin(a + Math.PI) * rad;
        const p1 = project(x1, y, z1, w, h);
        const p2 = project(x2, y, z2, w, h);
        const mid = project((x1 + x2) / 2, y, (z1 + z2) / 2, w, h);

        if (prev1) {
          const a1 = prev1, b1 = p1, a2 = prev2, b2 = p2;
          items.push({ z: (a1.z + b1.z) / 2, draw: () => drawBond(a1, b1, 4 * b1.scale, '#2563eb') });
          items.push({ z: (a2.z + b2.z) / 2, draw: () => drawBond(a2, b2, 4 * b2.scale, '#0d9488') });
        }
        prev1 = p1; prev2 = p2;

        // Complementary base-pair rung
        if (exp < 0.75) {
          items.push({
            z: mid.z + 1,
            draw: () => {
              drawBond(p1, mid, 3.5 * mid.scale, isAT ? '#ef4444' : '#f59e0b');
              drawBond(mid, p2, 3.5 * mid.scale, isAT ? '#22c55e' : '#38bdf8');
            }
          });
        }
        items.push({ z: p1.z, draw: () => drawSphere(p1.sx, p1.sy, 8 * p1.scale, '#2563eb', '#93c5fd') });
        items.push({ z: p2.z, draw: () => drawSphere(p2.sx, p2.sy, 8 * p2.scale, '#0d9488', '#99f6e4') });

        if (i === 2) hotspots.push({ idx: 0, sx: p1.sx, sy: p1.sy - 14, z: p1.z });
        if (i === 5) hotspots.push({ idx: 2, sx: mid.sx, sy: mid.sy - 10, z: mid.z });
        if (i === 8) hotspots.push({ idx: 1, sx: mid.sx, sy: mid.sy - 10, z: mid.z });
        if (i === 11) hotspots.push({ idx: 3, sx: p2.sx, sy: p2.sy - 14, z: p2.z });
      }

    // 11. NEURON & ACTION POTENTIAL (THPT)
    } else if (activeModel === 'neuron') {
      const soma = project(-95, 0, 0, w, h);
      // Dendrites radiating from Soma
      const dendEnds = [
        [-152, -46, 20], [-156, 12, -28], [-142, 52, 18], [-125, -62, -24], [-130, 62, -18]
      ];
      dendEnds.forEach((d, idx) => {
        const pd = project(d[0] - exp * 25, d[1] * (1 + exp * 0.4), d[2], w, h);
        items.push({ z: (soma.z + pd.z) / 2, draw: () => drawBond(soma, pd, 3.2 * soma.scale, '#0ea5e9') });
        if (idx === 0) hotspots.push({ idx: 1, sx: pd.sx, sy: pd.sy - 10, z: pd.z });
      });

      items.push({ z: soma.z, draw: () => drawSphere(soma.sx, soma.sy, 26 * soma.scale, '#2563eb', '#93c5fd') });
      hotspots.push({ idx: 0, sx: soma.sx, sy: soma.sy - 32 * soma.scale, z: soma.z });

      // Axon + Myelin Sheaths
      const pEnd = project(128, 0, 0, w, h);
      items.push({ z: 10, draw: () => drawBond(soma, pEnd, 4 * soma.scale, '#38bdf8') });

      [-45, 5, 55, 98].forEach((mx, idx) => {
        const pm = project(mx, exp * (idx % 2 === 0 ? -24 : 24), 0, w, h);
        items.push({ z: pm.z, draw: () => drawSphere(pm.sx, pm.sy, 15 * pm.scale, '#f59e0b', '#fef3c7') });
        if (idx === 1) hotspots.push({ idx: 2, sx: pm.sx, sy: pm.sy - 20 * pm.scale, z: pm.z });
      });

      // Synaptic Terminals
      [[156, -34, 15], [160, 0, -18], [156, 36, 12]].forEach((s, idx) => {
        const ps = project(s[0] + exp * 20, s[1], s[2], w, h);
        items.push({ z: (pEnd.z + ps.z) / 2, draw: () => drawBond(pEnd, ps, 2.5 * ps.scale, '#0ea5e9') });
        items.push({ z: ps.z, draw: () => drawSphere(ps.sx, ps.sy, 9 * ps.scale, '#16a34a', '#bbf7d0') });
        if (idx === 0) hotspots.push({ idx: 3, sx: ps.sx, sy: ps.sy - 14, z: ps.z });
      });

      // Animated Electrical Impulse traveling along Axon
      const tImp = (time * 0.75) % 1;
      const impP = project(-90 + tImp * 245, 0, 12, w, h);
      items.push({ z: impP.z - 40, draw: () => drawSphere(impP.sx, impP.sy, 8 * impP.scale, '#facc15', '#ffffff') });

    // 12. MAGNETIC FIELD & SOLENOID COIL (THPT)
    } else if (activeModel === 'magnetic') {
      const loops = 7;
      const coilR = 46;
      const len = 180 + exp * 50;

      // Magnetic field lines (closed loops around solenoid)
      const fieldAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
      fieldAngles.forEach((fa, fi) => {
        items.push({
          z: 5,
          draw: () => {
            ctx.save();
            ctx.strokeStyle = theme.isDark ? 'rgba(56,189,248,0.45)' : 'rgba(29,78,216,0.35)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let i = 0; i <= 48; i++) {
              const t = (i / 48) * Math.PI * 2;
              const fx = Math.cos(t) * (len * 0.72);
              const fr = (Math.sin(t) > 0 ? 1 : -1) * Math.pow(Math.abs(Math.sin(t)), 0.75) * (95 + exp * 25);
              const fy = Math.cos(fa) * fr;
              const fz = Math.sin(fa) * fr;
              const p = project(fx, fy, fz, w, h);
              if (i === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
            }
            ctx.stroke();
            ctx.restore();
          }
        });
        // Moving flux particle on each field loop
        const tFlux = (time * 0.65 + fi * 0.25) % 1;
        const aFlux = tFlux * Math.PI * 2;
        const fx = Math.cos(aFlux) * (len * 0.72);
        const fr = (Math.sin(aFlux) > 0 ? 1 : -1) * Math.pow(Math.abs(Math.sin(aFlux)), 0.75) * (95 + exp * 25);
        const fp = project(fx, Math.cos(fa) * fr, Math.sin(fa) * fr, w, h);
        items.push({ z: fp.z - 20, draw: () => drawSphere(fp.sx, fp.sy, 5 * fp.scale, '#38bdf8', '#ffffff') });
      });

      // Copper Solenoid Coil Turns
      for (let i = 0; i < loops; i++) {
        const cx = -len / 2 + (i / (loops - 1)) * len;
        items.push({
          z: 0,
          draw: () => {
            ctx.save();
            ctx.strokeStyle = '#ea580c';
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            for (let j = 0; j <= 32; j++) {
              const a = (j / 32) * Math.PI * 2;
              const p = project(cx, Math.cos(a) * coilR, Math.sin(a) * coilR, w, h);
              if (j === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
            }
            ctx.stroke();
            ctx.restore();
          }
        });
      }

      // Uniform internal B-field arrows
      const pN = project(len * 0.56, 0, 0, w, h);
      const pS = project(-len * 0.56, 0, 0, w, h);
      items.push({ z: -10, draw: () => drawBond(pS, pN, 3 * pN.scale, '#ef4444') });
      hotspots.push({ idx: 0, sx: project(0, -coilR - 10, 0, w, h).sx, sy: project(0, -coilR - 10, 0, w, h).sy, z: 0 });
      hotspots.push({ idx: 1, sx: project(0, 0, 0, w, h).sx, sy: project(0, 0, 0, w, h).sy, z: -10 });
      hotspots.push({ idx: 2, sx: pN.sx, sy: pN.sy - 18, z: pN.z });
    }

    items.sort((a, b) => b.z - a.z);
    items.forEach(item => item.draw());

    projectedHotspots = hotspots;
    hotspots.forEach(hs => {
      const isSel = hs.idx === selectedPartIdx;
      ctx.save();
      ctx.beginPath();
      ctx.arc(hs.sx, hs.sy, isSel ? 13 : 10.5, 0, Math.PI * 2);
      ctx.fillStyle = isSel ? theme.primary : theme.card;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isSel ? '#ffffff' : theme.primary;
      ctx.stroke();

      ctx.fillStyle = isSel ? (theme.isDark ? '#0b1120' : '#ffffff') : theme.fg;
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(hs.idx + 1), hs.sx, hs.sy + 0.5);
      ctx.restore();
    });

    time += 0.016;
    requestAnimationFrame(renderScene);
  }
  requestAnimationFrame(renderScene);

  // Pointer controls
  let lastX = 0, lastY = 0, downX = 0, downY = 0;
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    targetCam = null;
    lastX = downX = e.clientX;
    lastY = downY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    rotY += dx * 0.008;
    rotX += dy * 0.008;
    velY = dx * 0.0015;
    velX = dy * 0.0015;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener('pointerup', (e) => {
    dragging = false;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (const hs of projectedHotspots) {
        if (Math.hypot(hs.sx - cx, hs.sy - cy) <= 18) { selectPart(hs.idx, true); break; }
      }
    }
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoom = Math.max(0.65, Math.min(1.8, zoom - e.deltaY * 0.0008));
  }, { passive: false });

  // Toolbar controls
  const explodeSlider = document.getElementById('explode-slider');
  const explodeVal = document.getElementById('explode-val');
  explodeSlider.addEventListener('input', () => {
    explode = Number(explodeSlider.value);
    explodeVal.textContent = explode + '%';
  });

  document.getElementById('btn-zoom-in').addEventListener('click', () => { zoom = Math.min(1.8, zoom + 0.15); });
  document.getElementById('btn-zoom-out').addEventListener('click', () => { zoom = Math.max(0.65, zoom - 0.15); });
  document.getElementById('btn-reset').addEventListener('click', () => {
    stopTour();
    explode = 0; explodeSlider.value = 0; explodeVal.textContent = '0%';
    xray = false;
    const btn = document.getElementById('btn-xray');
    btn.setAttribute('aria-pressed', 'false');
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-secondary');
    targetCam = { rx: 0.42, ry: 0.5, zoom: 1.0 };
    announce('Đã đặt lại góc nhìn mô hình 3D');
  });

  document.getElementById('btn-xray').addEventListener('click', (e) => {
    xray = !xray;
    e.currentTarget.setAttribute('aria-pressed', String(xray));
    e.currentTarget.classList.toggle('btn-primary', xray);
    e.currentTarget.classList.toggle('btn-secondary', !xray);
    announce(xray ? 'Đã bật chế độ X-Quang' : 'Đã tắt chế độ X-Quang');
  });

  // Auto Tour
  const tourBanner = document.getElementById('tour-banner');
  const tourStepLabel = document.getElementById('tour-step-label');
  const tourStepText = document.getElementById('tour-step-text');
  const btnTourLabel = document.getElementById('btn-tour-label');

  function runTourStep() {
    const parts = MODELS[activeModel].parts;
    const idx = tourStep % parts.length;
    const part = parts[idx];
    selectPart(idx, true);
    tourBanner.hidden = false;
    tourStepLabel.textContent = `Auto Tour · Bước ${idx + 1}/${parts.length}`;
    tourStepText.textContent = `${part.name}: ${part.info}`;
    tourStep++;
  }

  function startTour() {
    tourActive = true;
    tourStep = 0;
    btnTourLabel.textContent = 'Dừng Tour';
    runTourStep();
    clearInterval(tourTimer);
    tourTimer = setInterval(runTourStep, 3800);
    announce('Bắt đầu chế độ Auto Tour');
  }

  function stopTour() {
    tourActive = false;
    clearInterval(tourTimer);
    tourBanner.hidden = true;
    btnTourLabel.textContent = 'Auto Tour';
  }

  document.getElementById('btn-tour').addEventListener('click', () => { if (tourActive) stopTour(); else startTour(); });
  document.getElementById('tour-stop-btn').addEventListener('click', stopTour);
  document.getElementById('hero-tour-btn').addEventListener('click', () => {
    document.getElementById('studio-3d').scrollIntoView({ behavior: 'smooth' });
    startTour();
  });

  // ============================================================
  // 4. Dynamic Grade Filter & Model Tabs
  // ============================================================
  const modelTablist = document.getElementById('model-tablist');

  function renderModelTabs() {
    modelTablist.innerHTML = '';
    const keys = Object.keys(MODELS).filter(k => activeLevel === 'all' || MODELS[k].level === activeLevel);
    if (!keys.includes(activeModel) && keys.length) {
      activeModel = keys[0];
    }
    keys.forEach(k => {
      const m = MODELS[k];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.id = 'tab-' + k;
      btn.dataset.model = k;
      btn.setAttribute('aria-selected', String(k === activeModel));
      btn.textContent = m.shortName;
      btn.addEventListener('click', () => {
        loadModel(k);
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      });
      modelTablist.appendChild(btn);
    });
  }

  document.querySelectorAll('.level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeLevel = btn.dataset.level;
      document.querySelectorAll('.level-btn').forEach(b => {
        const on = b.dataset.level === activeLevel;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      renderModelTabs();
      loadModel(activeModel);
    });
  });

  // ============================================================
  // 5. Model Inspector, AI Mascot & Quiz
  // ============================================================
  function selectPart(idx, moveCam = false) {
    const model = MODELS[activeModel];
    selectedPartIdx = idx;
    const part = model.parts[idx] || model.parts[0];
    document.getElementById('part-index').textContent = '#' + (idx + 1);
    document.getElementById('part-name').textContent = part.name;
    document.getElementById('part-info').textContent = part.info;
    if (moveCam && part.cam) targetCam = { ...part.cam };
    document.querySelectorAll('#part-list button').forEach((b, i) => b.classList.toggle('active', i === idx));
  }

  function loadModel(key) {
    stopTour();
    activeModel = key;
    const m = MODELS[key];
    document.getElementById('model-title').textContent = m.title;
    document.getElementById('model-desc').textContent = m.desc;
    document.getElementById('model-meta-badge').textContent = m.meta;

    document.querySelectorAll('#model-tablist [data-model]').forEach(t => {
      t.setAttribute('aria-selected', String(t.dataset.model === key));
    });

    const partList = document.getElementById('part-list');
    partList.innerHTML = '';
    m.parts.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'part-btn';
      btn.textContent = `${idx + 1}. ${p.name}`;
      btn.addEventListener('click', () => selectPart(idx, true));
      partList.appendChild(btn);
    });
    selectPart(0, true);

    const aiMsgs = document.getElementById('ai-messages');
    aiMsgs.innerHTML = `<div class="bubble-bot">Chào bạn! Mình là <strong>YooBot</strong>. Bạn đang xem mô hình <strong>${m.title}</strong>. Hãy hỏi mình bất kỳ câu hỏi nào nhé!</div>`;

    const aiSug = document.getElementById('ai-suggestions');
    aiSug.innerHTML = '';
    m.aiSuggestions.forEach(s => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip-btn';
      b.textContent = s;
      b.addEventListener('click', () => handleAiQuestion(s));
      aiSug.appendChild(b);
    });

    renderQuiz();
    announce('Đã chuyển sang mô hình ' + m.title);
  }

  const panelTabs = document.querySelectorAll('[data-panel]');
  panelTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.panel;
      panelTabs.forEach(t => {
        const isSel = t.dataset.panel === target;
        t.setAttribute('aria-selected', String(isSel));
        const panel = document.getElementById('panel-' + t.dataset.panel);
        if (isSel) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', 'until-found');
      });
    });
  });

  function handleAiQuestion(text) {
    const q = text.trim();
    if (!q) return;
    const aiMsgs = document.getElementById('ai-messages');
    const u = document.createElement('div');
    u.className = 'bubble-user';
    u.textContent = q;
    aiMsgs.appendChild(u);

    const lower = q.toLowerCase();
    const bank = MODELS[activeModel].aiAnswers;
    let reply = bank.default;
    for (const [kw, ans] of Object.entries(bank)) {
      if (kw !== 'default' && lower.includes(kw)) { reply = ans; break; }
    }

    const b = document.createElement('div');
    b.className = 'bubble-bot';
    b.textContent = reply;
    aiMsgs.appendChild(b);
    aiMsgs.scrollTop = aiMsgs.scrollHeight;
  }

  document.getElementById('ai-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('ai-input');
    handleAiQuestion(input.value);
    input.value = '';
  });

  function renderQuiz() {
    const quiz = MODELS[activeModel].quiz;
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';
    let correctCount = 0;
    const answered = new Set();
    document.getElementById('quiz-score').textContent = `0/${quiz.length} đúng`;

    quiz.forEach((item, qi) => {
      const card = document.createElement('div');
      card.className = 'quiz-card';
      const qEl = document.createElement('p');
      qEl.className = 'quiz-q';
      qEl.textContent = `Câu ${qi + 1}: ${item.q}`;
      card.appendChild(qEl);

      const fb = document.createElement('p');
      fb.className = 'muted-xs';
      fb.hidden = true;

      item.opts.forEach((opt, oi) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-opt';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          if (answered.has(qi)) return;
          answered.add(qi);
          const ok = oi === item.ans;
          if (ok) correctCount++;
          btn.style.borderColor = ok ? 'var(--success)' : 'var(--error)';
          btn.style.fontWeight = '700';
          fb.textContent = (ok ? 'Chính xác! ' : 'Chưa đúng. ') + item.exp;
          fb.style.color = ok ? 'var(--success)' : 'var(--error)';
          fb.hidden = false;
          document.getElementById('quiz-score').textContent = `${correctCount}/${quiz.length} đúng`;
        });
        card.appendChild(btn);
      });
      card.appendChild(fb);
      container.appendChild(card);
    });
  }
  document.getElementById('quiz-reset-btn').addEventListener('click', renderQuiz);

  // ============================================================
  // 6. K12 Library (All 12 THCS & THPT Models + Virtual Labs)
  // ============================================================
  const LIBRARY = [
    { title: 'Hệ Mặt Trời & Chuyển động hành tinh', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 6', modelKey: 'solar', desc: 'Quỹ đạo 8 hành tinh, Mặt Trăng và vành đai Sao Thổ trong không gian 3D.' },
    { title: 'Cấu tạo Trái Đất & Địa tầng', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'Địa lý 6', modelKey: 'earth', desc: 'Tách lớp Vỏ Trái Đất, Manti, Lõi ngoài lỏng và Lõi trong rắn.' },
    { title: 'Tế bào Động vật 3D', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 6', modelKey: 'cell', desc: 'Mổ xẻ màng sinh chất, nhân tế bào, ty thể, bộ máy Golgi và lưới nội chất.' },
    { title: 'Tế bào Thực vật & Lục lạp', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 6', modelKey: 'plant_cell', desc: 'Thành tế bào cellulose hình lục giác, không bào trung tâm và lục lạp quang hợp.' },
    { title: 'Hệ Tuần Hoàn & Tim Người 3D', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 8', modelKey: 'heart', desc: '4 ngăn tim co bóp theo nhịp sinh học và dòng máu giàu/nghèo oxy.' },
    { title: 'Hệ Tiêu Hóa Người 3D', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 8', modelKey: 'digestive', desc: 'Thực quản, dạ dày, gan, ruột non và ruột già với quá trình tiêu hóa.' },
    { title: 'Mô hình Nguyên tử Bohr & Lớp Electron', cat: 'STEM 3D', grade: 'THPT', subject: 'Hóa 10 · Lý 12', modelKey: 'atom', desc: 'Hạt nhân Proton–Neutron và các lớp vỏ electron K, L, M quay 3D.' },
    { title: 'Phân tử Tứ diện Metan (CH₄)', cat: 'STEM 3D', grade: 'THPT', subject: 'Hóa 10 & 11', modelKey: 'molecule', desc: 'Lai hóa sp³ hình tứ diện đều, góc liên kết 109,5° và mây electron.' },
    { title: 'Vòng Benzen C₆H₆ & Hệ liên hợp π', cat: 'STEM 3D', grade: 'THPT', subject: 'Hóa 11', modelKey: 'benzene', desc: 'Lục giác đều phẳng sp² và 2 vòng mây electron π giải tỏa.' },
    { title: 'Chuỗi xoắn kép ADN (Watson–Crick)', cat: 'K12 Tự nhiên', grade: 'THPT', subject: 'Sinh 10 & 12', modelKey: 'dna', desc: '2 mạch polynucleotide ngược chiều, cặp bazơ A–T, G–C và tháo xoắn.' },
    { title: 'Tế bào Thần kinh (Neuron) & Xung điện', cat: 'K12 Tự nhiên', grade: 'THPT', subject: 'Sinh 11', modelKey: 'neuron', desc: 'Thân nơron, sợi nhánh, bao myelin và dẫn truyền nhảy cóc qua eo Ranvier.' },
    { title: 'Từ trường Ống dây Solenoid', cat: 'Khoa học & Công nghệ', grade: 'THPT', subject: 'Vật lý 11 & 12', modelKey: 'magnetic', desc: 'Cuộn dây đồng dẫn dòng điện và hệ đường sức từ khép kín N → S.' },
    { title: 'Thí nghiệm ảo Định luật Ohm', cat: 'Khoa học & Công nghệ', grade: 'THCS', subject: 'Vật lý 9', labKey: 'ohm', desc: 'Điều chỉnh nguồn điện U, điện trở R và quan sát dòng electron trực tiếp.' },
    { title: 'Thí nghiệm ảo Thang pH & Quỳ tím', cat: 'STEM 3D', grade: 'THCS', subject: 'KHTN 8', labKey: 'ph', desc: 'Nhúng giấy chỉ thị vào 6 dung dịch từ axit mạnh HCl đến bazơ mạnh NaOH.' }
  ];

  let libCat = 'all';
  const libSearch = document.getElementById('lib-search');
  const libGrade = document.getElementById('lib-grade');
  const libGrid = document.getElementById('library-grid');

  function renderLibrary() {
    const q = libSearch.value.trim().toLowerCase();
    const gr = libGrade.value;
    const filtered = LIBRARY.filter(item =>
      (libCat === 'all' || item.cat === libCat) &&
      (gr === 'all' || item.grade === gr) &&
      (!q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.subject.toLowerCase().includes(q))
    );

    libGrid.innerHTML = '';
    if (!filtered.length) {
      libGrid.innerHTML = '<p class="muted-text">Không tìm thấy học liệu phù hợp với bộ lọc hiện tại.</p>';
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('article');
      card.className = 'surface-card lib-card';
      card.innerHTML = `
        <div>
          <div class="row-between">
            <span class="meta-badge">${item.subject}</span>
            <span class="muted-xs">${item.grade}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="muted-text">${item.desc}</p>
        </div>
        <div class="lib-card-foot">
          <span class="muted-xs">${item.cat}</span>
          <button type="button" class="btn btn-primary btn-sm open-item-btn">${item.labKey ? 'Mở thí nghiệm' : 'Mở mô hình 3D'}</button>
        </div>
      `;
      card.querySelector('.open-item-btn').addEventListener('click', () => {
        if (item.labKey) {
          document.querySelector(`[data-lab="${item.labKey}"]`)?.click();
          document.getElementById('virtual-lab').scrollIntoView({ behavior: 'smooth' });
        } else {
          if (activeLevel !== 'all' && MODELS[item.modelKey].level !== activeLevel) {
            activeLevel = 'all';
            document.querySelectorAll('.level-btn').forEach(b => {
              const on = b.dataset.level === 'all';
              b.classList.toggle('active', on);
              b.setAttribute('aria-pressed', String(on));
            });
            renderModelTabs();
          }
          loadModel(item.modelKey);
          document.getElementById('studio-3d').scrollIntoView({ behavior: 'smooth' });
        }
      });
      libGrid.appendChild(card);
    });
  }

  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      libCat = btn.dataset.cat;
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === libCat));
      renderLibrary();
    });
  });
  libSearch.addEventListener('input', renderLibrary);
  libGrade.addEventListener('change', renderLibrary);
  renderLibrary();

  // ============================================================
  // 7. Virtual Lab (Ohm's Law + pH Scale)
  // ============================================================
  const labTabs = document.querySelectorAll('[data-lab]');
  labTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.lab;
      labTabs.forEach(t => {
        const isSel = t.dataset.lab === target;
        t.setAttribute('aria-selected', String(isSel));
        const p = document.getElementById('lab-panel-' + t.dataset.lab);
        if (isSel) p.removeAttribute('hidden'); else p.setAttribute('hidden', 'until-found');
      });
      if (target === 'ohm') resizeOhmCanvas();
    });
  });

  const ohmCanvas = document.getElementById('ohm-canvas');
  const ohmCtx = ohmCanvas.getContext('2d');
  const ohmU = document.getElementById('ohm-u');
  const ohmR = document.getElementById('ohm-r');
  let ohmPhase = 0;

  function resizeOhmCanvas() {
    const rect = ohmCanvas.parentElement.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ohmCanvas.width = Math.floor(rect.width * dpr);
    ohmCanvas.height = Math.floor(rect.height * dpr);
    ohmCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeOhmCanvas();

  function updateOhmStats() {
    const U = Number(ohmU.value), R = Number(ohmR.value), I = U / R, P = U * I;
    document.getElementById('ohm-u-val').textContent = U + ' V';
    document.getElementById('ohm-r-val').textContent = R + ' Ω';
    document.getElementById('ohm-i-out').textContent = I.toFixed(2) + ' A';
    document.getElementById('ohm-p-out').textContent = P.toFixed(1) + ' W';
    const st = document.getElementById('ohm-state-out');
    if (I < 0.4) { st.textContent = 'Sáng yếu'; st.style.color = 'var(--muted)'; }
    else if (I <= 3.0) { st.textContent = 'Sáng ổn định'; st.style.color = 'var(--success)'; }
    else { st.textContent = 'Quá tải nhẹ'; st.style.color = 'var(--warning)'; }
  }
  ohmU.addEventListener('input', updateOhmStats);
  ohmR.addEventListener('input', updateOhmStats);
  updateOhmStats();

  function drawOhm() {
    const w = ohmCanvas.clientWidth, h = ohmCanvas.clientHeight;
    if (!w || !h) return;
    ohmCtx.clearRect(0, 0, w, h);

    const U = Number(ohmU.value), R = Number(ohmR.value), I = U / R;
    ohmPhase = (ohmPhase + Math.min(0.06, 0.004 + I * 0.01)) % 1;

    const padX = Math.max(40, w * 0.14), padY = 56;
    const left = padX, right = w - padX, top = padY, bottom = h - padY;

    ohmCtx.strokeStyle = theme.fg;
    ohmCtx.lineWidth = 2.5;
    ohmCtx.strokeRect(left, top, right - left, bottom - top);

    const perim = 2 * ((right - left) + (bottom - top));
    ohmCtx.fillStyle = theme.primary;
    for (let i = 0; i < 16; i++) {
      let d = ((i / 16 + ohmPhase) % 1) * perim;
      let ex, ey;
      const seg1 = right - left, seg2 = bottom - top;
      if (d < seg1) { ex = left + d; ey = top; }
      else if (d < seg1 + seg2) { ex = right; ey = top + (d - seg1); }
      else if (d < 2 * seg1 + seg2) { ex = right - (d - seg1 - seg2); ey = bottom; }
      else { ex = left; ey = bottom - (d - 2 * seg1 - seg2); }
      ohmCtx.beginPath();
      ohmCtx.arc(ex, ey, 4, 0, Math.PI * 2);
      ohmCtx.fill();
    }

    const midY = (top + bottom) / 2;
    ohmCtx.fillStyle = theme.bg;
    ohmCtx.fillRect(left - 18, midY - 16, 36, 32);
    ohmCtx.strokeStyle = theme.fg;
    ohmCtx.lineWidth = 3;
    ohmCtx.beginPath();
    ohmCtx.moveTo(left - 14, midY - 6); ohmCtx.lineTo(left + 14, midY - 6);
    ohmCtx.moveTo(left - 8, midY + 6); ohmCtx.lineTo(left + 8, midY + 6);
    ohmCtx.stroke();
    ohmCtx.fillStyle = theme.fg;
    ohmCtx.font = '600 12px sans-serif';
    ohmCtx.fillText(`${U}V`, left + 20, midY + 4);

    const midX = (left + right) / 2;
    ohmCtx.fillStyle = theme.card;
    ohmCtx.strokeStyle = theme.fg;
    ohmCtx.lineWidth = 2;
    ohmCtx.fillRect(midX - 36, bottom - 12, 72, 24);
    ohmCtx.strokeRect(midX - 36, bottom - 12, 72, 24);
    ohmCtx.fillStyle = theme.fg;
    ohmCtx.textAlign = 'center';
    ohmCtx.fillText(`R = ${R}Ω`, midX, bottom + 4);

    const brightness = Math.min(1, I / 3.2);
    if (brightness > 0.05) {
      const glow = ohmCtx.createRadialGradient(midX, top, 4, midX, top, 24 + brightness * 38);
      glow.addColorStop(0, `rgba(250, 204, 21, ${0.35 + brightness * 0.55})`);
      glow.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ohmCtx.fillStyle = glow;
      ohmCtx.beginPath();
      ohmCtx.arc(midX, top, 24 + brightness * 38, 0, Math.PI * 2);
      ohmCtx.fill();
    }
    ohmCtx.fillStyle = brightness > 0.2 ? '#facc15' : theme.card;
    ohmCtx.strokeStyle = theme.fg;
    ohmCtx.lineWidth = 2;
    ohmCtx.beginPath();
    ohmCtx.arc(midX, top, 16, 0, Math.PI * 2);
    ohmCtx.fill();
    ohmCtx.stroke();
    ohmCtx.textAlign = 'left';
  }
  (function ohmLoop() { drawOhm(); requestAnimationFrame(ohmLoop); })();

  const PH_SAMPLES = [
    { name: 'Axit HCl loãng', ph: 1.5, type: 'Axit mạnh', color: '#dc2626', explain: 'Axit clohiđric phân ly hoàn toàn tạo nồng độ ion H⁺ rất cao, làm giấy chỉ thị chuyển đỏ đậm.' },
    { name: 'Nước cốt chanh', ph: 2.4, type: 'Axit yếu', color: '#f97316', explain: 'Chứa axit citric tự nhiên, có vị chua và làm giấy chỉ thị chuyển sang màu cam.' },
    { name: 'Nước tinh khiết', ph: 7.0, type: 'Trung tính', color: '#22c55e', explain: 'Nồng độ H⁺ bằng OH⁻, môi trường trung tính, giấy chỉ thị giữ màu xanh lá.' },
    { name: 'Baking Soda', ph: 8.5, type: 'Bazơ yếu', color: '#14b8a6', explain: 'Dung dịch NaHCO₃ có tính kiềm nhẹ, thường dùng trung hòa axit dư.' },
    { name: 'Nước xà phòng', ph: 10.2, type: 'Bazơ', color: '#2563eb', explain: 'Có tính kiềm rõ rệt, làm giấy chỉ thị chuyển sang màu xanh dương đậm.' },
    { name: 'Dung dịch NaOH', ph: 13.0, type: 'Bazơ mạnh', color: '#4f46e5', explain: 'Natri hiđroxit phân ly hoàn toàn tạo nồng độ OH⁻ rất cao, làm giấy chỉ thị chuyển tím chàm.' }
  ];

  const phBtns = document.getElementById('ph-buttons');
  PH_SAMPLES.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ph-sample-btn';
    b.innerHTML = `<div class="fw-600">${s.name}</div><div class="mono-muted">pH ${s.ph}</div>`;
    b.addEventListener('click', () => {
      document.getElementById('ph-liquid').setAttribute('fill', s.color);
      document.getElementById('ph-strip-tip').setAttribute('fill', s.color);
      document.getElementById('ph-readout').textContent = `pH = ${s.ph.toFixed(1)}`;
      const typeEl = document.getElementById('ph-type');
      typeEl.textContent = 'Môi trường ' + s.type;
      typeEl.style.color = s.color;
      document.getElementById('ph-explain').textContent = s.explain;
      announce(`Đã chọn ${s.name}, pH bằng ${s.ph}, môi trường ${s.type}`);
    });
    phBtns.appendChild(b);
  });

  // ============================================================
  // 8. Teacher LMS (localStorage Persistence)
  // ============================================================
  const DEFAULT_ASSIGNMENTS = [
    { id: 1, title: 'Khám phá Hệ Tuần Hoàn — Tim 3D', cls: '8A1', due: '05/01/2027', done: 34, total: 36, avg: '9.1' },
    { id: 2, title: 'Chuỗi xoắn kép ADN & Nguyên tắc bổ sung', cls: '12A2', due: '08/01/2027', done: 31, total: 38, avg: '8.8' },
    { id: 3, title: 'Từ trường Ống dây Solenoid', cls: '11A1', due: '10/01/2027', done: 27, total: 35, avg: '8.5' }
  ];

  let assignments = (() => {
    try {
      const raw = localStorage.getItem('yoobook_lms_assignments');
      return raw ? JSON.parse(raw) : DEFAULT_ASSIGNMENTS;
    } catch { return DEFAULT_ASSIGNMENTS; }
  })();

  function saveAssignments() {
    try { localStorage.setItem('yoobook_lms_assignments', JSON.stringify(assignments)); } catch {}
  }

  function renderLMS() {
    const tbody = document.getElementById('lms-tbody');
    tbody.innerHTML = '';
    assignments.forEach(a => {
      const pct = Math.round((a.done / a.total) * 100);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="fw-600">${a.title}</td>
        <td class="muted-xs">${a.cls}</td>
        <td class="mono-muted">${a.due}</td>
        <td>
          <div class="progress-wrap">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <span class="mono-muted">${a.done}/${a.total}</span>
          </div>
        </td>
        <td class="text-right mono-val">${a.avg}</td>
        <td class="text-right"><button type="button" class="btn-mini del-btn" aria-label="Xóa bài tập ${a.title}">Xóa</button></td>
      `;
      tr.querySelector('.del-btn').addEventListener('click', () => {
        assignments = assignments.filter(item => item.id !== a.id);
        saveAssignments();
        renderLMS();
        announce('Đã xóa bài tập ' + a.title);
      });
      tbody.appendChild(tr);
    });
  }
  renderLMS();

  assignDialog.addEventListener('close', () => {
    if (assignDialog.returnValue === 'save') {
      const title = document.getElementById('assign-title').value.trim();
      const cls = document.getElementById('assign-class').value.trim();
      const rawDue = document.getElementById('assign-due').value;
      const [y, m, d] = rawDue.split('-');
      assignments.unshift({ id: Date.now(), title, cls, due: `${d}/${m}/${y}`, done: 0, total: 35, avg: '—' });
      saveAssignments();
      renderLMS();
      document.getElementById('assign-title').value = '';
      announce('Đã giao bài tập 3D mới: ' + title);
    }
    assignDialog.returnValue = '';
  });

  // ============================================================
  // 9. Pricing Toggle
  // ============================================================
  const PLANS = {
    teacher: [
      { name: 'Teacher Basic', price: '49.000đ', period: '/tháng', features: ['300+ mô hình 3D K12', 'Trình chiếu 3D Slide cơ bản', 'Tối đa 2 lớp học LMS'] },
      { name: 'Teacher Plus', price: '99.000đ', period: '/tháng', features: ['800+ mô hình 3D & Thí nghiệm ảo', 'Auto Tour theo GDPT 2018', 'Tối đa 5 lớp học LMS'] },
      { name: 'Teacher Pro', price: '149.000đ', period: '/tháng', highlight: true, features: ['Toàn bộ 1.200+ mô hình 3D/XR', 'AI Mascot hỗ trợ soạn câu hỏi', 'Quản lý 15 lớp & chấm tự động'] },
      { name: 'Teacher Unlimited', price: '499.000đ', period: '/tháng', features: ['Không giới hạn lớp học & học sinh', 'Xuất báo cáo tiến độ chi tiết', 'Hỗ trợ tập huấn trực tiếp'] }
    ],
    student: [
      { name: 'Student Free', price: '0đ', period: '/tháng', features: ['50+ mô hình 3D mẫu miễn phí', 'Xoay 360° & xem chú thích', 'Không quảng cáo'] },
      { name: 'Student Plus', price: '99.000đ', period: '/tháng', features: ['Kho học liệu 3D theo khối lớp', 'Thí nghiệm ảo Vật lý – Hóa học', 'Luyện tập trắc nghiệm sau bài'] },
      { name: 'Student Pro', price: '199.000đ', period: '/tháng', highlight: true, features: ['Toàn bộ học liệu 3D/XR K12', 'AI Mascot giải đáp 24/7', 'Lộ trình ôn tập cá nhân hóa'] },
      { name: 'Student Unlimited', price: '499.000đ', period: '/tháng', features: ['Mở khóa toàn bộ STEM & Vũ trụ', 'Không giới hạn lượt hỏi AI', 'Hỗ trợ iPad, Web & kính XR'] }
    ]
  };

  let priceMode = 'teacher';
  const priceGrid = document.getElementById('pricing-grid');
  const priceTeacherBtn = document.getElementById('price-teacher-btn');
  const priceStudentBtn = document.getElementById('price-student-btn');

  const checkoutDialog = document.getElementById('checkout-dialog');
  const checkoutPlanName = document.getElementById('checkout-plan-name');
  const checkoutPlanPrice = document.getElementById('checkout-plan-price');
  const checkoutTopupLink = document.getElementById('checkout-topup-link');

  function openCheckout(plan) {
    if (plan.price === '0đ') {
      authDialog.showModal();
      return;
    }
    const slug = plan.name.toLowerCase().replace(/\s+/g, '-');
    checkoutPlanName.textContent = plan.name;
    checkoutPlanPrice.textContent = plan.price + plan.period;
    checkoutTopupLink.href = `https://studio-sieu-cap-vip-pro.vercel.app/topup?source=yoobook3d&plan=${encodeURIComponent(slug)}`;
    checkoutDialog.showModal();
  }

  function renderPricing() {
    priceGrid.innerHTML = '';
    PLANS[priceMode].forEach(p => {
      const card = document.createElement('div');
      card.className = 'surface-card price-card';
      const isFree = p.price === '0đ';
      card.innerHTML = `
        <div class="stack-sm">
          <div class="row-between">
            <h3 class="panel-title">${p.name}</h3>
            ${p.highlight ? '<span class="tag-primary">Phổ biến</span>' : ''}
          </div>
          <div><span class="price-val">${p.price}</span> <span class="muted-xs">${p.period}</span></div>
          <ul class="price-list">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        </div>
        <button type="button" class="btn ${p.highlight ? 'btn-primary' : 'btn-secondary'} btn-full choose-plan-btn">
          ${isFree ? 'Bắt đầu miễn phí' : 'Thanh toán VietQR SePay'}
        </button>
      `;
      card.querySelector('.choose-plan-btn').addEventListener('click', () => openCheckout(p));
      priceGrid.appendChild(card);
    });
  }

  function setPriceMode(mode) {
    priceMode = mode;
    const isT = mode === 'teacher';
    priceTeacherBtn.setAttribute('aria-pressed', String(isT));
    priceStudentBtn.setAttribute('aria-pressed', String(!isT));
    priceTeacherBtn.classList.toggle('active', isT);
    priceStudentBtn.classList.toggle('active', !isT);
    renderPricing();
  }
  priceTeacherBtn.addEventListener('click', () => setPriceMode('teacher'));
  priceStudentBtn.addEventListener('click', () => setPriceMode('student'));
  renderPricing();

  // Initialize Tabs & Default Model
  renderModelTabs();
  loadModel('solar');
})();
