(() => {
  'use strict';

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
  // 3. 3D Models Data
  // ============================================================
  const MODELS = {
    solar: {
      title: 'Hệ Mặt Trời (Solar System)',
      meta: 'KHTN 6 · Thiên văn học',
      desc: 'Quan sát 8 hành tinh quay quanh Mặt Trời theo quỹ đạo elip, so sánh khoảng cách và vành đai Sao Thổ trong không gian 3D.',
      parts: [
        { name: 'Mặt Trời', info: 'Ngôi sao trung tâm chiếm 99,86% tổng khối lượng Hệ Mặt Trời, phát sáng nhờ phản ứng nhiệt hạch chuyển hóa Hydro thành Heli.', cam: { rx: 0.35, ry: 0.2, zoom: 1.35 } },
        { name: 'Trái Đất & Mặt Trăng', info: 'Hành tinh thứ 3 tính từ Mặt Trời, duy nhất có nước lỏng ổn định trên bề mặt và bầu khí quyển giàu oxy nuôi dưỡng sự sống.', cam: { rx: 0.45, ry: 1.1, zoom: 1.2 } },
        { name: 'Sao Hỏa', info: 'Hành tinh Đỏ với bề mặt giàu oxit sắt, có ngọn núi lửa Olympus Mons cao nhất Hệ Mặt Trời (~21,9 km).', cam: { rx: 0.38, ry: 2.1, zoom: 1.1 } },
        { name: 'Sao Mộc', info: 'Hành tinh khí khổng lồ lớn nhất Hệ Mặt Trời, nổi bật với Vết Đỏ Lớn — cơn bão tồn tại hàng trăm năm.', cam: { rx: 0.32, ry: 3.4, zoom: 1.0 } },
        { name: 'Sao Thổ & Vành đai', info: 'Sở hữu hệ thống vành đai băng và đá rộng lớn, dễ quan sát nhất trong Hệ Mặt Trời.', cam: { rx: 0.55, ry: 4.8, zoom: 0.95 } }
      ],
      aiSuggestions: ['Tại sao các hành tinh quay quanh Mặt Trời?', 'Vành đai Sao Thổ cấu tạo từ gì?', 'Trái Đất cách Mặt Trời bao xa?'],
      aiAnswers: {
        'quay': 'Các hành tinh quay quanh Mặt Trời nhờ lực hấp dẫn cực lớn của Mặt Trời kết hợp với vận tốc chuyển động quán tính ban đầu, tạo nên quỹ đạo elip ổn định.',
        'vành đai': 'Vành đai Sao Thổ được cấu tạo từ hàng tỷ mảnh băng nước tinh khiết, bụi và đá vũ trụ có kích thước từ hạt cát đến cả tòa nhà.',
        'trái đất': 'Trái Đất cách Mặt Trời trung bình khoảng 149,6 triệu km (1 AU). Ánh sáng từ Mặt Trời mất khoảng 8 phút 20 giây để tới Trái Đất.',
        'default': 'Lực hấp dẫn của Mặt Trời giữ 8 hành tinh chuyển động trên quỹ đạo. Bạn có thể kéo thanh Tách lớp 3D để giãn rộng khoảng cách quỹ đạo hoặc chạm từng điểm số!'
      },
      quiz: [
        { q: 'Hành tinh nào có hệ thống vành đai băng nổi bật nhất?', opts: ['Sao Hỏa', 'Sao Thổ', 'Sao Kim'], ans: 1, exp: 'Sao Thổ nổi tiếng với hệ thống vành đai băng và đá rộng lớn nhất.' },
        { q: 'Mặt Trời chiếm khoảng bao nhiêu phần trăm khối lượng Hệ Mặt Trời?', opts: ['Khoảng 50%', 'Khoảng 75%', 'Khoảng 99,86%'], ans: 2, exp: 'Mặt Trời chiếm tới 99,86% tổng khối lượng toàn Hệ Mặt Trời.' }
      ]
    },
    cell: {
      title: 'Tế bào Động vật (Animal Cell)',
      meta: 'KHTN 6 & 8 · Sinh học tế bào',
      desc: 'Kéo thanh Tách lớp 3D để mổ xẻ màng sinh chất và quan sát nhân tế bào, ty thể, bộ máy Golgi và lưới nội chất bên trong.',
      parts: [
        { name: 'Nhân tế bào (Nucleus)', info: 'Trung tâm điều khiển mọi hoạt động sống của tế bào, chứa vật chất di truyền ADN quyết định tính trạng sinh vật.', cam: { rx: 0.25, ry: 0.4, zoom: 1.3 } },
        { name: 'Ty thể (Mitochondria)', info: '"Nhà máy năng lượng" của tế bào, thực hiện hô hấp tế bào để tạo ra ATP cung cấp năng lượng cho mọi hoạt động.', cam: { rx: 0.4, ry: 1.8, zoom: 1.2 } },
        { name: 'Màng sinh chất', info: 'Lớp màng kép phospholipid bao bọc tế bào, kiểm soát sự trao đổi chất có chọn lọc giữa tế bào và môi trường.', cam: { rx: 0.3, ry: 2.9, zoom: 1.0 } },
        { name: 'Bộ máy Golgi', info: 'Đóng gói, phân loại và vận chuyển protein, lipid đến đúng vị trí trong hoặc ngoài tế bào.', cam: { rx: 0.5, ry: 4.1, zoom: 1.2 } },
        { name: 'Lưới nội chất', info: 'Mạng lưới ống màng tổng hợp protein (lưới nội chất hạt) và lipid (lưới nội chất trơn).', cam: { rx: 0.2, ry: 5.2, zoom: 1.15 } }
      ],
      aiSuggestions: ['Chức năng của Ty thể là gì?', 'Tế bào động vật khác tế bào thực vật thế nào?', 'Nhân tế bào chứa gì?'],
      aiAnswers: {
        'ty thể': 'Ty thể là "nhà máy năng lượng" của tế bào vì nó phân giải glucose trong hô hấp tế bào để tổng hợp phân tử ATP.',
        'thực vật': 'Tế bào động vật KHÔNG có thành tế bào cellulose, không có lục lạp và thường không có không bào trung tâm lớn như tế bào thực vật.',
        'nhân': 'Nhân tế bào chứa nhiễm sắc thể (ADN) mang thông tin di truyền và nhân con giúp tổng hợp ribosome.',
        'default': 'Tế bào động vật là tế bào nhân thực gồm màng sinh chất, tế bào chất với nhiều bào quan và nhân có màng bao bọc.'
      },
      quiz: [
        { q: 'Bào quan nào được mệnh danh là "nhà máy năng lượng" của tế bào?', opts: ['Bộ máy Golgi', 'Ty thể', 'Màng sinh chất'], ans: 1, exp: 'Ty thể sản xuất năng lượng ATP qua quá trình hô hấp tế bào.' },
        { q: 'Thành phần nào KHÔNG có ở tế bào động vật?', opts: ['Nhân tế bào', 'Ty thể', 'Lục lạp'], ans: 2, exp: 'Lục lạp chỉ có ở tế bào thực vật và một số sinh vật quang hợp.' }
      ]
    },
    molecule: {
      title: 'Cấu trúc Tinh thể & Phân tử (CH₄)',
      meta: 'KHTN 7 & 8 · Hóa học',
      desc: 'Mô hình tứ diện không gian của phân tử Metan (CH₄) kết nối liên kết cộng hóa trị với góc liên kết chuẩn 109,5°.',
      parts: [
        { name: 'Nguyên tử Cacbon (C)', info: 'Nằm ở tâm tứ diện với 4 electron hóa trị lớp ngoài cùng, tạo 4 liên kết cộng hóa trị bền vững.', cam: { rx: 0.35, ry: 0.5, zoom: 1.3 } },
        { name: 'Nguyên tử Hydro (H)', info: '4 nguyên tử Hydro phân bố đều tại 4 đỉnh hình tứ diện đều để giảm thiểu lực đẩy giữa các cặp electron.', cam: { rx: 0.5, ry: 1.9, zoom: 1.15 } },
        { name: 'Liên kết cộng hóa trị σ', info: 'Được hình thành do sự dùng chung cặp electron giữa nguyên tử C và H, góc liên kết H–C–H bằng 109,5°.', cam: { rx: 0.25, ry: 3.1, zoom: 1.25 } },
        { name: 'Lớp vỏ Electron hóa trị', info: 'Đám mây xác suất electron bao quanh phân tử, quyết định tính phân cực và tương tác liên phân tử.', cam: { rx: 0.6, ry: 4.5, zoom: 1.0 } }
      ],
      aiSuggestions: ['Vì sao góc liên kết là 109,5°?', 'Liên kết cộng hóa trị là gì?', 'Phân tử CH₄ có phân cực không?'],
      aiAnswers: {
        '109': 'Do 4 cặp electron liên kết đẩy nhau mạnh nhất có thể trong không gian 3 chiều, chúng sắp xếp thành hình tứ diện đều với góc 109,5°.',
        'cộng hóa trị': 'Liên kết cộng hóa trị là liên kết hóa học hình thành giữa hai nguyên tử bằng một hay nhiều cặp electron dùng chung.',
        'phân cực': 'Phân tử CH₄ có cấu trúc tứ diện đối xứng hoàn toàn nên các mômen lưỡng cực triệt tiêu nhau — phân tử không phân cực.',
        'default': 'Mô hình 3D giúp bạn hình dung rõ hình học phân tử trong không gian 3 chiều thay vì hình vẽ phẳng 2D.'
      },
      quiz: [
        { q: 'Góc liên kết H–C–H trong phân tử Metan (CH₄) bằng bao nhiêu?', opts: ['90°', '109,5°', '180°'], ans: 1, exp: 'Cấu trúc tứ diện đều có góc liên kết chuẩn là 109,5°.' },
        { q: 'Nguyên tử Cacbon tạo bao nhiêu liên kết cộng hóa trị trong CH₄?', opts: ['2', '3', '4'], ans: 2, exp: 'Cacbon có hóa trị IV nên tạo 4 liên kết đơn với 4 nguyên tử Hydro.' }
      ]
    },
    heart: {
      title: 'Hệ Tuần Hoàn — Tim Người 3D',
      meta: 'KHTN 8 · Sinh học cơ thể người',
      desc: 'Quan sát cấu trúc 4 ngăn tim đập theo nhịp sinh học và dòng máu giàu oxy (đỏ) / nghèo oxy (xanh) lưu thông liên tục.',
      parts: [
        { name: 'Tâm thất trái', info: 'Ngăn tim có thành cơ dày nhất, co bóp đẩy máu giàu oxy vào động mạch chủ đi nuôi toàn bộ cơ thể.', cam: { rx: 0.2, ry: 0.4, zoom: 1.2 } },
        { name: 'Tâm nhĩ trái', info: 'Tiếp nhận máu giàu oxy từ phổi trở về qua 4 tĩnh mạch phổi rồi đẩy xuống tâm thất trái.', cam: { rx: 0.35, ry: 1.4, zoom: 1.25 } },
        { name: 'Tâm thất phải', info: 'Co bóp đẩy máu nghèo oxy lên động mạch phổi để trao đổi khí tại phổi.', cam: { rx: 0.25, ry: -0.9, zoom: 1.2 } },
        { name: 'Động mạch chủ (Aorta)', info: 'Động mạch lớn nhất cơ thể, dẫn máu giàu oxy áp suất cao từ tâm thất trái phân nhánh đến mọi cơ quan.', cam: { rx: 0.5, ry: 0.2, zoom: 1.1 } }
      ],
      aiSuggestions: ['Vì sao thành tâm thất trái dày nhất?', 'Tim người có mấy ngăn?', 'Máu đỏ tươi và đỏ thẫm khác nhau thế nào?'],
      aiAnswers: {
        'dày': 'Tâm thất trái phải tạo áp lực lớn nhất để bơm máu đi qua vòng tuần hoàn lớn tới tận đầu và các chi, nên thành cơ dày gấp 3 lần tâm thất phải.',
        'ngăn': 'Tim người gồm 4 ngăn: 2 tâm nhĩ ở trên (trái, phải) nhận máu về và 2 tâm thất ở dưới (trái, phải) bơm máu đi.',
        'máu': 'Máu giàu oxy (đỏ tươi) đi từ phổi qua nửa tim trái nuôi cơ thể; máu giàu CO₂ (đỏ thẫm) trở về nửa tim phải để lên phổi trao đổi khí.',
        'default': 'Mô hình tim 3D đập theo nhịp sinh học. Hãy bật chế độ X-Quang hoặc Tách lớp để xem rõ 4 ngăn tim!'
      },
      quiz: [
        { q: 'Ngăn tim nào có thành cơ dày nhất?', opts: ['Tâm nhĩ phải', 'Tâm thất phải', 'Tâm thất trái'], ans: 2, exp: 'Tâm thất trái bơm máu đi toàn cơ thể nên có thành cơ dày nhất.' },
        { q: 'Máu giàu oxy từ phổi trở về ngăn nào của tim đầu tiên?', opts: ['Tâm nhĩ trái', 'Tâm nhĩ phải', 'Tâm thất phải'], ans: 0, exp: 'Tĩnh mạch phổi dẫn máu giàu oxy đổ trực tiếp vào tâm nhĩ trái.' }
      ]
    }
  };

  // ============================================================
  // 4. Custom HTML5 Canvas 3D Engine
  // ============================================================
  const canvas = document.getElementById('stage3d');
  const ctx = canvas.getContext('2d');

  let activeModel = 'solar';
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
      ctx.lineWidth = 1.4;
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

  function draw3DOrbit(radius, w, h, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const p = project(Math.cos(a) * radius, 0, Math.sin(a) * radius, w, h);
      if (i === 0) ctx.moveTo(p.sx, p.sy); else ctx.lineTo(p.sx, p.sy);
    }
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
        const px = Math.cos(ang) * rad;
        const pz = Math.sin(ang) * rad;
        const py = exp * (i % 2 === 0 ? -18 : 18);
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
          items.push({
            z: (p.z + p0.z) / 2 + 1,
            draw: () => {
              ctx.save();
              ctx.strokeStyle = theme.isDark ? '#94a3b8' : '#475569';
              ctx.lineWidth = Math.max(2, 6 * p.scale);
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(p0.sx, p0.sy);
              ctx.lineTo(p.sx, p.sy);
              ctx.stroke();
              ctx.restore();
            }
          });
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
        items.push({
          z: bp.z - 25,
          draw: () => drawSphere(bp.sx, bp.sy, 4.2 * bp.scale, isOxy ? '#ef4444' : '#3b82f6', '#ffffff', 0.9)
        });
      }

      chambers.forEach(c => {
        const p = project(c.x, c.y, c.z, w, h);
        items.push({ z: p.z, draw: () => drawSphere(p.sx, p.sy, c.r * p.scale, c.color, c.hi, xray ? 0.85 : 0.96) });
        if (c.partIdx >= 0) hotspots.push({ idx: c.partIdx, sx: p.sx, sy: p.sy - (c.r + 8) * p.scale, z: p.z });
      });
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
  // 5. Model Switching, Inspector, AI Mascot & Quiz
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

    document.querySelectorAll('[data-model]').forEach(t => t.setAttribute('aria-selected', String(t.dataset.model === key)));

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

  document.querySelectorAll('[data-model]').forEach(tab => tab.addEventListener('click', () => loadModel(tab.dataset.model)));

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
  // 6. K12 Library
  // ============================================================
  const LIBRARY = [
    { title: 'Hệ Mặt Trời & Chuyển động hành tinh', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 6', modelKey: 'solar', desc: 'Quan sát quỹ đạo 8 hành tinh, hiện tượng ngày đêm và vành đai Sao Thổ.' },
    { title: 'Cấu tạo Tế bào Động vật 3D', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 6', modelKey: 'cell', desc: 'Tách lớp màng sinh chất, khám phá nhân tế bào, ty thể và lưới nội chất.' },
    { title: 'Hình học Phân tử & Liên kết hóa học', cat: 'STEM 3D', grade: 'THPT', subject: 'Hóa học 10', modelKey: 'molecule', desc: 'Cấu trúc tứ diện đều 109,5°, đám mây electron và mạng tinh thể 3D.' },
    { title: 'Hệ Tuần Hoàn & Hoạt động của Tim', cat: 'K12 Tự nhiên', grade: 'THCS', subject: 'KHTN 8', modelKey: 'heart', desc: 'Mô phỏng 4 ngăn tim đập theo nhịp sinh học và hai vòng tuần hoàn máu.' },
    { title: 'Thí nghiệm Định luật Ohm & Mạch điện', cat: 'Khoa học & Công nghệ', grade: 'THCS', subject: 'Vật lý 9', labKey: 'ohm', desc: 'Điều chỉnh nguồn điện, điện trở và đo cường độ dòng điện trực tiếp.' },
    { title: 'Di sản Hoàng Thành Thăng Long XR', cat: 'Văn hóa & Lịch sử', grade: 'Tiểu học', subject: 'Lịch sử 4', modelKey: 'solar', desc: 'Khám phá kiến trúc lịch sử trực quan kết hợp thuyết minh Auto Tour.' }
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
          document.getElementById('virtual-lab').scrollIntoView({ behavior: 'smooth' });
        } else {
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
    const U = Number(ohmU.value);
    const R = Number(ohmR.value);
    const I = U / R;
    const P = U * I;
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
    const w = ohmCanvas.clientWidth;
    const h = ohmCanvas.clientHeight;
    if (!w || !h) return;
    ohmCtx.clearRect(0, 0, w, h);

    const U = Number(ohmU.value);
    const R = Number(ohmR.value);
    const I = U / R;
    ohmPhase = (ohmPhase + Math.min(0.06, 0.004 + I * 0.01)) % 1;

    const padX = Math.max(40, w * 0.14);
    const padY = 56;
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
    { id: 2, title: 'Tách lớp Tế bào Động vật', cls: '6A3', due: '08/01/2027', done: 29, total: 35, avg: '8.6' },
    { id: 3, title: 'Thí nghiệm ảo Định luật Ohm', cls: '9B2', due: '10/01/2027', done: 24, total: 32, avg: '8.4' }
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

  function renderPricing() {
    priceGrid.innerHTML = '';
    PLANS[priceMode].forEach(p => {
      const card = document.createElement('div');
      card.className = 'surface-card price-card';
      card.innerHTML = `
        <div class="stack-sm">
          <div class="row-between">
            <h3 class="panel-title">${p.name}</h3>
            ${p.highlight ? '<span class="tag-primary">Phổ biến</span>' : ''}
          </div>
          <div><span class="price-val">${p.price}</span> <span class="muted-xs">${p.period}</span></div>
          <ul class="price-list">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        </div>
        <button type="button" class="btn ${p.highlight ? 'btn-primary' : 'btn-secondary'} btn-full choose-plan-btn">Chọn gói này</button>
      `;
      card.querySelector('.choose-plan-btn').addEventListener('click', () => authDialog.showModal());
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

  loadModel('solar');
})();
