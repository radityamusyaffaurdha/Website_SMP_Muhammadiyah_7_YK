/* SMP Muhammadiyah 7 Yogyakarta - interaksi website (JavaScript Vanilla) */
'use strict';

/* ===== KONFIGURASI: ubah di sini ===== */
const CONFIG = {
  waNumber: '6282167776565',                       // nomor WhatsApp (format internasional, tanpa +)
  waMessage: 'Halo, saya ingin bertanya mengenai informasi SMP Muhammadiyah 7 Yogyakarta. Mohon bantuannya untuk memberikan informasi lebih lanjut. Terima kasih.',
  registerUrl: 'https://spmb.smpmuh7jogja.sch.id/',  // tautan pendaftaran online
  heroInterval: 5000
};

const IMG = 'assets/images/';
const GALLERY = [
  { f: 'gallery/outbound-sejenak-melepas-rutinitas.webp', c: 'Outbound', a: 'Siswa bermain percikan air di sungai pada kegiatan outbound', t: 1 },
  { f: 'gallery/pengajian-penceramah-aula.webp', c: 'Pengajian', a: 'Penceramah dan jamaah pada Pengajian Ahad Kliwon' },
  { f: 'igexport-DcxnR3Fkjd3-2.jpg', c: 'Pembelajaran', a: 'Kolase foto dokumentasi pembelajaran' },
  { f: 'gallery/seni-harmoni-gerak-keceriaan.webp', c: 'Seni', a: 'Siswi berbusana biru toska berpose bersama dalam pentas tari', t: 1 },
  { f: 'gallery/outbound-helm-pelampung.webp', c: 'Outbound', a: 'Siswa berhelm dan berpelampung bersiap susur sungai' },
  { f: 'gallery/literasi-gerakan-literasi-siswa.webp', c: 'Pembelajaran', a: 'Gerakan Literasi Siswa: siswa menunjukkan tulisan tangannya' },
  { f: 'gallery/pengajian-peserta-jamaah.webp', c: 'Pengajian', a: 'Penceramah dan peserta pengajian di aula', t: 1 },
  { f: 'gallery/outbound-kolase-sungai.webp', c: 'Outbound', a: 'Kolase siswa bermain di aliran sungai' },
  { f: 'igexport-DcxnR3Fkjd3-7.jpg', c: 'Pembelajaran', a: 'Siswa menulis dengan kutipan tentang literasi' },
  { f: 'gallery/outbound-susur-sungai.webp', c: 'Outbound', a: 'Siswa susur sungai dengan ban' },
  { f: 'gallery/literasi-menulis-tangan.webp', c: 'Pembelajaran', a: 'Tangan siswa menulis di atas kertas', t: 1 },
  { f: 'gallery/pengajian-kolase-peserta.webp', c: 'Pengajian', a: 'Kolase peserta Pengajian Ahad Kliwon' },
  { f: 'gallery/outbound-kolase-ban.webp', c: 'Outbound', a: 'Kolase siswa membawa ban susur sungai' },
  { f: 'gallery/outbound-foto-bersama.webp', c: 'Outbound', a: 'Foto bersama peserta outbound di tengah rimbun pepohonan', t: 1 },
  { f: 'gallery/outbound-bw-susur-sungai.webp', c: 'Outbound', a: 'Siswa berayun di atas ban di sungai, foto hitam putih' }
];
const SPMB_POSTERS = [
  { f: 'igexport-De2_XgzEtBZ.webp', a: 'Poster PPDB 2027/2028: jenis beasiswa yang tersedia' },
  { f: 'igexport-De2_XgzEtBZ-2.webp', a: 'Poster Beasiswa Prestasi Akademik' },
  { f: 'igexport-De2_XgzEtBZ-3.webp', a: 'Poster Beasiswa Prestasi Non Akademik tingkat internasional' },
  { f: 'igexport-De2_XgzEtBZ-4.webp', a: 'Poster Beasiswa Prestasi Non Akademik tingkat nasional' },
  { f: 'igexport-De2_XgzEtBZ-5.webp', a: 'Poster Beasiswa Prestasi Non Akademik tingkat provinsi' },
  { f: 'igexport-De2_XgzEtBZ-6.webp', a: 'Poster Beasiswa Prestasi Non Akademik tingkat kabupaten atau kota' },
  { f: 'igexport-De2_XgzEtBZ-7.webp', a: 'Poster Beasiswa Tahfidz' },
  { f: 'igexport-De2_XgzEtBZ-8.webp', a: 'Poster Beasiswa Bina Lingkungan (BILUNG)' }
];

/* Prestasi: hanya data yang tertulis pada poster. year kosong = tidak tertera. */
const ACHIEVEMENTS = [
  /* Data diambil dari tulisan pada masing-masing poster (nama lomba, juara, tahun). Kolom kosong = tidak tertulis pada poster. */
  { f: 'igexport-DfQouDAEvkv-2.jpg', rank: 'Juara 1', name: 'Matematika, Olimpiade Sains Nasional (Puspresnas)', level: '', year: '' },
  { f: 'igexport-DfQouDAEvkv-8.jpg', rank: 'Juara 1 dan Juara 3', name: 'Futsal Liga AAFI U-16 Region Yogyakarta dan Futsal Piala Ketua DPRD Kota Yogyakarta', level: '', year: '2026' },
  { f: 'igexport-DfQouDAEvkv-9.jpg', rank: 'Juara 1', name: 'Lomba Futsal Liga Futsal AAFI U-16 Women', level: '', year: '2026' },
  { f: 'prestasi/prestasi-forum-sepakbola-u15-girls.webp', rank: 'Juara 1', name: 'Forum Sepakbola Anak Indonesia Seri Nasional U-15 Girls', level: '', year: '2026' },
  { f: 'prestasi/prestasi-raysportindo-tsfl.webp', rank: 'Juara 1', name: 'Rayspotindo TSFL', level: '', year: '2026' },
  { f: 'prestasi/prestasi-junior-premier-league.webp', rank: 'Juara 2', name: 'Junior Premier League', level: '', year: '2026' },
  { f: 'igexport-DfQouDAEvkv-3.jpg', rank: 'Juara 1', name: 'Kejuaraan Volly Antar PCM', level: '', year: '' },
  { f: 'igexport-DfQouDAEvkv-11.jpg', rank: 'Juara 2', name: 'Lari Estafet 4x400 m, Kejuaraan Atletik Pelajar Muhammadiyah Se-DIY', level: '', year: '' },
  { f: 'igexport-DfQouDAEvkv-4.jpg', rank: 'Juara 2', name: 'Lari 100 m, Kejuaraan Atletik Pelajar Muhammadiyah Se-DIY', level: '', year: '' },
  { f: 'prestasi/prestasi-pekan-olahraga-siswa.webp', rank: 'Juara 2', name: 'Pekan Olahraga Siswa', level: '', year: '2026' },
  { f: 'prestasi/prestasi-kejuaraan-taekwondo-pelajar.webp', rank: 'Juara 1', name: 'Kejuaraan Taekwondo Pelajar', level: '', year: '2026' },
  { f: 'prestasi/prestasi-ugm-taekwondo-championship.webp', rank: 'Juara 1', name: 'UGM Taekwondo Championship (UGMTC)', level: '', year: '2026' },
  { f: 'igexport-DfQouDAEvkv-7.jpg', rank: 'Juara 3', name: 'Kejuaraan Bulutangkis Sleman Challenge', level: '', year: '2025' },
  { f: 'prestasi/prestasi-kejurda-esport-diy.webp', rank: 'Juara 3', name: 'Kejurda Esport DIY', level: '', year: '2026' },
  { f: 'igexport-DfQouDAEvkv-5.jpg', rank: 'Juara 2', name: 'Lomba Macapat, Festival Bulan Bahasa MAN 1 Sleman', level: '', year: '' },
  { f: 'igexport-DfQouDAEvkv-12.jpg', rank: 'Juara Harapan 3', name: 'Lomba Video Relawan HUT ke-81 PMI, PMI Kota Yogyakarta', level: '', year: '2026' },
  { f: 'igexport-DfQouDAEvkv-10.jpg', rank: 'Peringkat 10', name: 'Lomba Mural SMP Se-Kota Yogyakarta', level: '', year: '2026' }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== Pembantu: scroller horizontal (tombol, progres, drag mouse) ===== */
function hScroller(vp, opt = {}) {
  const { prev, next, bar } = opt;
  const max = () => vp.scrollWidth - vp.clientWidth;
  function update() {
    const m = max(), x = vp.scrollLeft;
    if (prev) prev.disabled = x <= 2;
    if (next) next.disabled = x >= m - 2;
    if (bar) bar.style.transform = `scaleX(${m > 2 ? Math.min(1, (x + vp.clientWidth) / vp.scrollWidth) : 1})`;
  }
  const by = d => vp.scrollBy({ left: d * Math.max(240, vp.clientWidth * .7), behavior: reduceMotion ? 'auto' : 'smooth' });
  if (prev) prev.addEventListener('click', () => by(-1));
  if (next) next.addEventListener('click', () => by(1));
  vp.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(update); ro.observe(vp); if (vp.firstElementChild) ro.observe(vp.firstElementChild); }
  /* geser dengan mouse (sentuh & trackpad sudah native) */
  let down = false, moved = false, sx = 0, sl = 0;
  vp.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0 || max() <= 2) return; down = true; moved = false; sx = e.clientX; sl = vp.scrollLeft; });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; vp.classList.add('is-dragging'); }
    if (moved) vp.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => { if (!down) return; down = false; vp.classList.remove('is-dragging'); });
  vp.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  vp.addEventListener('dragstart', e => e.preventDefault());
  update();
  return { update };
}

/* ===== Pembantu: satu panel aktif, buka ke samping (desktop) / ke bawah (HP) ===== */
function expander(root, itemSel, scroller) {
  const items = $$(itemSel, root), mainSel = '.xc-main, .kc-main';
  const setOpen = (it, on) => { it.classList.toggle('open', on); $(mainSel, it).setAttribute('aria-expanded', on); };
  const sync = () => root.classList.toggle('has-open', items.some(x => x.classList.contains('open')));
  function settle(it) {
    setTimeout(() => {
      if (scroller && scroller.scrollWidth > scroller.clientWidth + 2) {
        const r = it.getBoundingClientRect(), v = scroller.getBoundingClientRect();
        const target = scroller.scrollLeft + (r.left - v.left) - Math.max(0, (v.width - r.width) / 2);
        scroller.scrollTo({ left: Math.max(0, target), behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      const b = it.getBoundingClientRect().bottom, over = b - (window.innerHeight - 20);
      if (over > 0) window.scrollBy({ top: over, behavior: reduceMotion ? 'auto' : 'smooth' });
    }, reduceMotion ? 0 : 780);
  }
  function toggle(it) {
    const was = it.classList.contains('open');
    items.forEach(x => setOpen(x, false));
    if (!was) { setOpen(it, true); settle(it); }
    sync();
  }
  items.forEach(it => {
    const btn = $(mainSel, it);
    btn.addEventListener('click', () => toggle(it));
    $$('[data-close]', it).forEach(c => c.addEventListener('click', () => { setOpen(it, false); sync(); btn.focus(); }));
  });
  root.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const o = items.find(x => x.classList.contains('open')); if (!o) return;
    setOpen(o, false); sync(); $(mainSel, o).focus();
  });
}

/* ===== Konfigurasi ke DOM ===== */
(function applyConfig() {
  const wa = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(CONFIG.waMessage)}`;
  const w1 = $('#waFloat'); if (w1) w1.href = wa;
  const w3 = $('#waGo'); if (w3) w3.href = wa;
  const w2 = $('#contactWA'); if (w2) w2.href = wa;
  const r = $('#ppdbRegister'); if (r) r.href = CONFIG.registerUrl;
})();

/* ===== Loading screen (+- 5 detik, satu kali saat halaman dibuka) ===== */
const preloader = $('#preloader');
const LOAD_MS = 5000, t0 = performance.now();
let preDone = false;
function hidePreloader() {
  if (preDone || !preloader) return; preDone = true;
  preloader.classList.add('done');
  setTimeout(() => preloader.remove(), 700);
  setTimeout(() => window.__openSpmb && window.__openSpmb(), 800);
}
setTimeout(hidePreloader, LOAD_MS);
window.addEventListener('keydown', e => { if (e.key === 'Escape') hidePreloader(); });

/* ===== Header, progress, back to top ===== */
const heroSlidesEl = $('#heroSlides');
const header = $('#siteHeader'), bar = $('#scrollProgress'), toTop = $('#toTop');
function onScroll() {
  const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle('scrolled', y > 40);
  bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
  toTop.classList.toggle('show', y > 600);
  if (!reduceMotion && y < window.innerHeight * 1.3) heroSlidesEl.style.transform = `translate3d(0,${(y * 0.12).toFixed(1)}px,0)`;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

/* ===== Menu mobile: tutup saat link dipilih ===== */
const menu = $('#mainMenu');
$$('a.nav-link, a.dd-link', menu).forEach(a => a.addEventListener('click', () => {
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
const toggler = $('.navbar-toggler');
menu.addEventListener('show.bs.collapse', () => toggler.setAttribute('aria-label', 'Tutup menu'));
menu.addEventListener('hide.bs.collapse', () => toggler.setAttribute('aria-label', 'Buka menu'));

/* ===== Active nav berdasarkan section ===== */
const navLinks = $$('.navbar-nav a[href^="#"]');
const SPY_IDS = ['beranda', 'profil', 'visi-misi', 'guru-karyawan', 'fasilitas', 'program', 'kelas-peminatan', 'ekstrakurikuler', 'trial-class', 'prestasi', 'galeri', 'alumni', 'ppdb', 'kontak'].filter(id => $('#' + id));
let activeId = '';
function setActive(id) {
  if (id === activeId) return; activeId = id;
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id && !a.classList.contains('nav-cta')));
  $$('.nav-dd').forEach(d => $('.dd-toggle', d).classList.toggle('active', !!$('.dd-link.active', d)));
}
/* menu aktif = section terakhir yang bagian atasnya sudah melewati garis baca (30% layar); satu pendengar, urutan pasti */
function updateSpy() {
  const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
  const line = hh + window.innerHeight * .3;
  let cur = SPY_IDS[0];
  for (const id of SPY_IDS) { if ($('#' + id).getBoundingClientRect().top <= line) cur = id; else break; }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = SPY_IDS[SPY_IDS.length - 1];
  setActive(cur);
}
let spyRaf = 0;
window.addEventListener('scroll', () => { if (!spyRaf) spyRaf = requestAnimationFrame(() => { spyRaf = 0; updateSpy(); }); }, { passive: true });
window.addEventListener('resize', updateSpy);
window.addEventListener('load', updateSpy);
updateSpy();

/* ===== Dropdown navbar: hover (desktop) + klik/keyboard ===== */
(function dropdowns() {
  const dds = $$('[data-dd]'), hoverMq = window.matchMedia('(min-width: 1200px) and (hover: hover)');
  const setOpen = (d, on) => { d.classList.toggle('open', on); $('.dd-toggle', d).setAttribute('aria-expanded', on); };
  const closeAll = except => dds.forEach(d => { if (d !== except) setOpen(d, false); });
  dds.forEach(d => {
    const t = $('.dd-toggle', d); let timer = null;
    t.addEventListener('click', () => { const on = hoverMq.matches ? true : !d.classList.contains('open'); closeAll(d); setOpen(d, on); });
    d.addEventListener('mouseenter', () => { if (!hoverMq.matches) return; clearTimeout(timer); closeAll(d); setOpen(d, true); });
    d.addEventListener('mouseleave', () => { if (!hoverMq.matches) return; timer = setTimeout(() => setOpen(d, false), 160); });
    d.addEventListener('focusout', e => { if (!d.contains(e.relatedTarget)) setOpen(d, false); });
    $$('.dd-link', d).forEach(a => a.addEventListener('click', () => setOpen(d, false)));
  });
  document.addEventListener('click', e => { if (!e.target.closest('[data-dd]')) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = dds.find(d => d.classList.contains('open')); if (o) { setOpen(o, false); $('.dd-toggle', o).focus(); } } });
  /* tautan Sejarah: buka kotak sejarah di profil */
  $$('[data-open-sejarah]').forEach(a => a.addEventListener('click', () => {
    const box = $('#sejarahMore'), btn = $('#sejarahBtn');
    if (box && btn && !box.classList.contains('show')) btn.click();
  }));
})();

/* ===== Hero slider (autoplay + panah + titik + swipe) ===== */
(function heroSlider() {
  const slides = $$('.hero-slide'), dots = $('#heroDots'), hero = $('#beranda');
  let i = 0, timer = null;
  slides.forEach((s, n) => {
    const d = document.createElement('button');
    d.type = 'button'; d.setAttribute('role', 'tab'); d.setAttribute('aria-label', `Foto ${n + 1}: ${s.dataset.label}`);
    d.addEventListener('click', () => { go(n); start(); });
    dots.appendChild(d);
  });
  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k !== i); });
    $$('button', dots).forEach((d, k) => { d.classList.toggle('is-active', k === i); d.setAttribute('aria-selected', k === i); });
  }
  function stop() { clearInterval(timer); timer = null; }
  function start() { stop(); if (!reduceMotion) timer = setInterval(() => go(i + 1), CONFIG.heroInterval); }
  $('#heroPrev').addEventListener('click', () => { go(i - 1); start(); });
  $('#heroNext').addEventListener('click', () => { go(i + 1); start(); });
  let sx = null, sy = null;
  hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { go(dx < 0 ? i + 1 : i - 1); start(); }
    sx = null;
  }, { passive: true });
  hero.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { go(i - 1); start(); }
    if (e.key === 'ArrowRight') { go(i + 1); start(); }
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  new IntersectionObserver(([en]) => en.isIntersecting ? start() : stop(), { threshold: .2 }).observe(hero);
  go(0); start();
})();

/* ===== Prestasi: scroll vertikal -> horizontal (terkunci sementara), swipe native di HP ===== */
(function achievements() {
  const sec = $('#prestasi'), stick = $('#achSticky'), track = $('#achTrack');
  const prev = $('#achPrev'), next = $('#achNext'), bar = $('#achBar');
  track.innerHTML = ACHIEVEMENTS.map((a, n) => `
    <article class="ach-item" role="listitem">
      <button type="button" class="ach-photo" data-ach="${n}" aria-label="Perbesar poster: ${a.rank} ${a.name}">
        <img src="${IMG + a.f}" alt="Dokumentasi prestasi: ${a.rank} ${a.name}" ${n > 5 ? 'loading="lazy"' : ''} width="1120" height="1400" draggable="false">
        ${(a.year || a.level) ? `<span class="ach-chip">${a.year || a.level}</span>` : ''}
      </button>
      <div class="ach-cap">
        <span class="ach-no">${String(n + 1).padStart(2, '0')} / ${String(ACHIEVEMENTS.length).padStart(2, '0')}</span>
        <span class="rank">${a.rank}</span>
        <h3>${a.name}</h3>
        ${a.year ? `<p>Tahun ${a.year}</p>` : ''}
      </div>
    </article>`).join('');
  track.addEventListener('click', e => {
    const b = e.target.closest('[data-ach]'); if (!b) return;
    openLightbox(ACHIEVEMENTS.map(a => ({ src: IMG + a.f, cap: `${a.rank}: ${a.name}`, alt: `${a.rank} ${a.name}` })), +b.dataset.ach, b);
  });

  /* mode terkunci: tablet/desktop tanpa reduced-motion. HP: swipe native. */
  const mq = window.matchMedia('(min-width: 768px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)');
  const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
  const vw = () => document.documentElement.clientWidth;
  let pinned = false, travel = 0, stickyBroken = false;
  const step = () => { const c = $('.ach-item', track); return c ? c.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 22) : 300; };

  function layout() {
    pinned = mq.matches && !stickyBroken;
    sec.classList.toggle('pinned', pinned);
    if (pinned) {
      track.style.transform = '';
      const lastCard = track.lastElementChild, endX = lastCard.offsetLeft + lastCard.offsetWidth + parseFloat(getComputedStyle(track).paddingRight || 0);
      travel = Math.max(0, endX - vw());                        /* jarak nyata sampai kartu terakhir, tanpa ruang kosong */
      sec.style.height = (stick.offsetHeight + travel) + 'px';  /* tinggi scroll = jarak horizontal */
    } else { sec.style.height = ''; track.style.transform = ''; }
    update();
  }
  function progress() {
    const dist = sec.offsetHeight - stick.offsetHeight;
    return dist > 0 ? Math.min(1, Math.max(0, (headerH() - sec.getBoundingClientRect().top) / dist)) : 0;
  }
  function update() {
    let p;
    if (pinned) {
      p = progress();
      /* pengaman: bila sticky tidak bekerja di peramban/CSS tertentu, kembali ke geser biasa agar tidak ada ruang kosong */
      if (p > .04 && p < .96 && Math.abs(stick.getBoundingClientRect().top - headerH()) > 6) { stickyBroken = true; layout(); return; }
      track.style.transform = `translate3d(${-p * travel}px,0,0)`;
      prev.disabled = p <= 0.001; next.disabled = p >= 0.999;
      bar.style.transform = `scaleX(${Math.max(.04, Math.min(1, (p * travel + vw()) / Math.max(track.offsetWidth, 1)))})`;
    } else {
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max - 2;
      bar.style.transform = `scaleX(${max > 2 ? Math.min(1, (track.scrollLeft + track.clientWidth) / track.scrollWidth) : 1})`;
    }
  }
  function move(dir) {
    if (pinned) {
      const dist = sec.offsetHeight - stick.offsetHeight;
      const p = Math.min(1, Math.max(0, progress() + dir * step() / Math.max(travel, 1)));
      window.scrollTo({ top: window.scrollY + sec.getBoundingClientRect().top - headerH() + p * dist, behavior: 'smooth' });
    } else track.scrollBy({ left: dir * step(), behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  /* trackpad horizontal / shift+wheel pada area terkunci -> menggerakkan galeri */
  sec.addEventListener('wheel', e => { if (pinned && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); window.scrollBy(0, e.deltaX); } }, { passive: false });
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
  });
  let raf = 0;
  window.addEventListener('scroll', () => { if (pinned && !raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); }, { passive: true });
  track.addEventListener('scroll', () => { if (!pinned) update(); }, { passive: true });
  window.addEventListener('resize', layout);
  mq.addEventListener('change', layout);
  window.addEventListener('load', layout);
  $$('img', track).forEach(im => im.addEventListener('load', layout));
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(track);
  layout();
})();

/* ===== Ekstrakurikuler pilihan & Kelas Peminatan ===== */
(function interactiveCards() {
  const ekVp = $('#ekViewport'), ekTrack = $('#ekTrack');
  if (ekVp) {
    hScroller(ekVp, { prev: $('#ekPrev'), next: $('#ekNext'), bar: $('#ekBar') });
    expander(ekTrack, '.xc', ekVp);
  }
  const kcRow = $('#kcRow');
  if (kcRow) { hScroller(kcRow); expander(kcRow, '.kc', kcRow); }
})();

/* ===== Angka kuota: hitung naik saat terlihat ===== */
(function countUp() {
  const els = $$('[data-count]'); if (!els.length || reduceMotion) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1100;
    const tick = t => { const k = Math.min(1, (t - t0) / dur), v = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * v); if (k < 1) requestAnimationFrame(tick); };
    el.textContent = '0'; requestAnimationFrame(tick);
  }), { threshold: .6 });
  els.forEach(el => io.observe(el));
})();

/* ===== Galeri editorial: kolom bertingkat + filter ===== */
(function gallery() {
  const grid = $('#galleryGrid'), filters = $('#galleryFilters');
  const cats = ['Semua', ...new Set(GALLERY.map(g => g.c))];
  filters.innerHTML = cats.map((c, n) => `<button type="button" class="${n ? '' : 'active'}" data-cat="${c}" aria-pressed="${n === 0}">${c}</button>`).join('');
  let cat = 'Semua', cols = 0, shown = [];
  const colCount = () => window.innerWidth >= 1200 ? 5 : window.innerWidth >= 768 ? 3 : 2;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $('img', e.target).classList.add('in'); io.unobserve(e.target); } }), { threshold: .08, rootMargin: '0px 0px -30px 0px' });
  function render() {
    cols = colCount();
    shown = GALLERY.map((g, i) => ({ g, i })).filter(x => cat === 'Semua' || x.g.c === cat);
    grid.innerHTML = shown.map((x, n) => `
      <button type="button" class="g-item" style="--d:${(n % cols) * 70}ms" data-i="${x.i}" data-cap="${x.g.a}" aria-label="Perbesar foto: ${x.g.a}">
        <img class="reveal-clip" src="${IMG + x.g.f}" alt="${x.g.a}" loading="lazy" draggable="false">
      </button>`).join('');
    $$('.g-item', grid).forEach(el => { if (reduceMotion) $('img', el).classList.add('in'); else io.observe(el); });
  }
  filters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.cat;
    $$('button', filters).forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    render();
  });
  grid.addEventListener('click', e => {
    const b = e.target.closest('.g-item'); if (!b) return;
    const items = shown.map(x => ({ src: IMG + x.g.f, cap: x.g.a, alt: x.g.a }));
    openLightbox(items, shown.findIndex(x => x.i === +b.dataset.i), b);
  });
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (colCount() !== cols) render(); }, 150); });
  const sch = $('#openScholarship');
  if (sch) sch.addEventListener('click', () => {
    openLightbox(SPMB_POSTERS.map(g => ({ src: IMG + g.f, cap: g.a, alt: g.a })), 0, sch);
  });
  render();
})();

/* ===== Lightbox ===== */
const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
let lbItems = [], lbIdx = 0, lbOpener = null;
function showLb() {
  const it = lbItems[lbIdx];
  lbImg.src = it.src; lbImg.alt = it.alt || ''; lbCap.textContent = `${it.cap} (${lbIdx + 1}/${lbItems.length})`;
  const multi = lbItems.length > 1;
  $('.lb-prev', lb).style.display = $('.lb-next', lb).style.display = multi ? '' : 'none';
}
function openLightbox(items, idx, opener) {
  lbItems = items; lbIdx = Math.max(0, idx); lbOpener = opener || null;
  lb.hidden = false; document.body.style.overflow = 'hidden';
  showLb(); $('.lb-close', lb).focus();
}
function closeLightbox() {
  lb.hidden = true; document.body.style.overflow = ''; lbImg.removeAttribute('src');
  if (lbOpener) lbOpener.focus();
}
const lbStep = d => { lbIdx = (lbIdx + d + lbItems.length) % lbItems.length; showLb(); };
$('.lb-close', lb).addEventListener('click', closeLightbox);
$('.lb-prev', lb).addEventListener('click', () => lbStep(-1));
$('.lb-next', lb).addEventListener('click', () => lbStep(1));
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbStep(-1);
  if (e.key === 'ArrowRight') lbStep(1);
  if (e.key === 'Tab') { // jaga fokus di dalam lightbox
    const f = $$('button', lb).filter(b => b.style.display !== 'none');
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
let lsx = null;
lb.addEventListener('touchstart', e => { lsx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (lsx === null) return;
  const dx = e.changedTouches[0].clientX - lsx; lsx = null;
  if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
}, { passive: true });

/* ===== Profil Guru & Karyawan: grid seragam + modal profil (data: js/data/staff.js) ===== */
(function staffProfiles() {
  const grid = $('#stfGrid'), data = window.STAFF_DATA, modal = $('#stfModal'); if (!grid || !data || !modal) return;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dir = data.photoDir || 'assets/images/guru/', ext = data.photoExt || 'webp';
  /* Urutan tampil: yang punya foto (daftar otomatis js/data/photo-manifest.js) lebih dulu, tanpa foto di akhir.
     Urutan asli di staff.js dipertahankan di dalam masing-masing kelompok (sort stabil). */
  const avail = Array.isArray(window.STAFF_PHOTOS) ? new Set(window.STAFF_PHOTOS) : null, failed = new Set();
  const hasPhoto = r => !!r.photo && (!avail || avail.has(r.photo));
  const recs = data.records.map((r, k) => ({ r, k })).sort((a, b) => (hasPhoto(b.r) - hasPhoto(a.r)) || (a.k - b.k)).map(x => x.r);
  const photoSrc = (r, thumb) => hasPhoto(r) ? `${dir}${thumb ? 'thumb/' : ''}${r.photo}.${ext}` : '';
  const sil = '<svg class="stf-sil" viewBox="0 0 100 125" aria-hidden="true" focusable="false"><circle cx="50" cy="46" r="17"/><path d="M12 125c0-27 17-41 38-41s38 14 38 41z"/></svg>';
  const img = (r, i, thumb) => photoSrc(r, thumb) && !failed.has(i) ? `<img src="${esc(photoSrc(r, thumb))}" alt="Foto ${esc(r.name)}" width="${thumb ? 420 : 720}" height="${thumb ? 630 : 1080}" loading="lazy" decoding="async" data-i="${i}">` : '';
  /* placeholder biru selalu ada di bawah foto: foto yang gagal dimuat dibuang, tidak ada ikon rusak, tinggi tetap */
  grid.innerHTML = recs.map((r, i) => `
    <article class="stf">
      <button class="stf-main" type="button" data-i="${i}" aria-haspopup="dialog" aria-label="Lihat profil ${esc(r.name)}">
        <span class="stf-photo">${sil}${img(r, i, true)}</span>
        <span class="stf-text"><span class="stf-name">${esc(r.name)}</span><span class="stf-pos">${esc(r.position)}</span></span>
      </button>
    </article>`).join('');
  const onLoad = e => { if (e.target.tagName === 'IMG') { e.target.classList.add('is-loaded'); e.target.parentElement.classList.add('has-img'); } };
  const onError = e => { if (e.target.tagName === 'IMG') { failed.add(+e.target.dataset.i); e.target.remove(); } };
  [grid, modal].forEach(el => { el.addEventListener('load', onLoad, true); el.addEventListener('error', onError, true); });

  const dialog = $('.stf-dialog', modal), mPhoto = $('#stfmPhoto'), mTags = $('#stfmTags'), mName = $('#stfmName'), mEdu = $('#stfmEdu'), closeBtn = $('.stf-x', modal);
  let invoker = null, hideTimer = 0;
  function open(i, from) {
    const r = recs[i]; invoker = from;
    mPhoto.innerHTML = sil + img(r, i, false);
    mName.textContent = r.name;
    mTags.innerHTML = `<span class="stf-tag">${esc(r.category === 'Tendik' ? 'Tenaga Kependidikan (Tendik)' : 'Guru')}</span>` + (r.position !== r.category ? `<span class="stf-tag alt">${esc(r.position)}</span>` : '');
    const edu = (r.education || []).filter(Boolean);
    mEdu.hidden = !edu.length;
    mEdu.innerHTML = edu.length ? `<h4>Pendidikan</h4><ul>${edu.map(e => `<li>${esc(e)}</li>`).join('')}</ul>` : '';
    clearTimeout(hideTimer);
    modal.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { modal.classList.add('open'); closeBtn.focus({ preventScroll: true }); });
  }
  function close(refocus = true) {
    if (modal.hidden) return;
    modal.classList.remove('open'); document.body.style.overflow = '';
    hideTimer = setTimeout(() => { modal.hidden = true; mPhoto.innerHTML = ''; }, reduceMotion ? 0 : 280);
    if (refocus && invoker) invoker.focus({ preventScroll: true });
  }
  grid.addEventListener('click', e => { const b = e.target.closest('.stf-main'); if (b) open(+b.dataset.i, b); });
  closeBtn.addEventListener('click', () => close());
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    else if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }   /* satu-satunya elemen fokus di dalam dialog */
  }, true);
})();

/* ===== Testimoni Alumni: dua profil unggulan (data: js/data/alumni.js) ===== */
(function alumniTestimonials() {
  const grid = $('#almGrid'), data = window.ALUMNI_DATA; if (!grid || !data) return;
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = r => r.initials || r.name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  grid.innerHTML = data.records.map(r => {
    const paras = (r.testimonial || []).filter(Boolean), pts = (r.highlights || []).filter(Boolean);
    const body = paras.length
      ? `<blockquote class="alm-quote">${paras.map(t => `<p>${esc(t)}</p>`).join('')}</blockquote>`
      : `<ul class="alm-points">${pts.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
    return `
    <article class="alm-card">
      <div class="alm-photo"><span class="alm-ini" aria-hidden="true">${esc(initials(r))}</span>${r.photo ? `<img src="${esc(r.photo)}" alt="Foto ${esc(r.name)}" width="800" height="1000" loading="lazy" decoding="async">` : ''}</div>
      <div class="alm-content">
        <span class="alm-year">Alumni tahun ${esc(r.year)}</span>
        <h3 class="alm-name">${esc(r.name)}</h3>
        ${body}
      </div>
    </article>`;
  }).join('');
  grid.addEventListener('load', e => { if (e.target.tagName === 'IMG') e.target.classList.add('is-loaded'); }, true);
  grid.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);
})();

/* ===== Menu mobile: kunci scroll halaman saat terbuka ===== */
(function mobileMenuLock() {
  const menu = $('#mainMenu'); if (!menu) return;
  const mobile = () => window.innerWidth < 1200;
  /* tinggi panel = sisa layar di bawah header (selalu muat, isi bisa di-scroll di dalam panel) */
  const fit = () => { menu.style.maxHeight = mobile() && menu.classList.contains('show') ? Math.max(200, window.innerHeight - menu.getBoundingClientRect().top - 12) + 'px' : ''; };
  const sync = () => { document.documentElement.classList.toggle('menu-open', menu.classList.contains('show') && mobile()); fit(); };
  new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', sync);
})();

/* ===== Label editorial bernomor di setiap section ===== */
(function sectionLabels() {
  const map = [['profil', 'Jati diri kami'], ['visi-misi', 'Arah dan tujuan'], ['guru-karyawan', 'Para pendidik'], ['fasilitas', 'Ruang tumbuh siswa'], ['program', 'Pengembangan potensi'], ['kelas-peminatan', 'Jalur belajar pilihan'], ['ekstrakurikuler', 'Minat dan bakat'], ['trial-class', 'Sekilas kegiatan'], ['prestasi', 'Jejak juara'], ['galeri', 'Cerita dan dokumentasi'], ['alumni', 'Cerita lulusan'], ['ppdb', 'Langkah bergabung']];
  map.forEach(([id, name], n) => {
    const sec = $('#' + id), h = sec && $('h2.section-title', sec); if (!h || $('.sec-label', sec)) return;
    const l = document.createElement('span');
    l.className = 'sec-label' + (h.classList.contains('text-white') ? ' on-dark' : '');
    l.innerHTML = `<b>${String(n + 1).padStart(2, '0')}</b>${name}`;
    h.parentNode.insertBefore(l, h);
  });
})();

/* ===== Kursor kustom: hanya desktop dengan pointer presisi ===== */
(function customCursor() {
  const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  if (!mq.matches || reduceMotion) return;
  const root = document.documentElement;
  const dot = document.createElement('div'), ring = document.createElement('div');
  dot.className = 'cur-dot'; ring.className = 'cur-ring'; ring.innerHTML = '<i></i><b></b>';
  dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
  document.body.append(dot, ring);
  root.classList.add('has-cursor');
  let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false;
  const LINK = 'a,button,[role="button"],summary,label,select,.xc-main,.kc-main,.g-item,.ach-photo,.vid-play';
  const set = (c, on) => root.classList.toggle(c, on);
  function loop() {
    rx += (x - rx) * .2; ry += (y - ry) * .2;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    raf = (Math.abs(x - rx) > .1 || Math.abs(y - ry) > .1) ? requestAnimationFrame(loop) : 0;
  }
  window.addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    if (!shown) { shown = true; rx = x; ry = y; set('cur-on', true); }
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('mouseover', e => {
    const t = e.target;
    set('cur-link', !!(t.closest && t.closest(LINK)));
    set('cur-hide', t.tagName === 'IFRAME' || (t.matches && t.matches('input,textarea')));
  });
  document.addEventListener('mousedown', () => set('cur-down', true));
  document.addEventListener('mouseup', () => set('cur-down', false));
  document.documentElement.addEventListener('mouseleave', () => set('cur-hide', true));
  document.documentElement.addEventListener('mouseenter', () => set('cur-hide', false));
  mq.addEventListener('change', () => { if (!mq.matches) { root.classList.remove('has-cursor'); dot.remove(); ring.remove(); } });
})();

/* ===== Video (kedua video sama): autoplay muted saat terlihat, loop, tombol suara & putar/jeda ===== */
function setupVideo(vid, playId, sndId, fbId) {
  const v = $(vid); if (!v) return;
  const play = $(playId), snd = $(sndId), fb = $(fbId);
  const setPlayUi = on => { play.innerHTML = `<i class="bi bi-${on ? 'pause' : 'play'}-fill"></i>`; play.setAttribute('aria-label', on ? 'Jeda video' : 'Putar video'); };
  const setSndUi = () => { const on = !v.muted; snd.setAttribute('aria-pressed', on); snd.setAttribute('aria-label', on ? 'Matikan suara' : 'Nyalakan suara'); snd.innerHTML = `<i class="bi bi-volume-${on ? 'up' : 'mute'}-fill"></i><span>${on ? 'Suara menyala' : 'Suara mati'}</span>`; };
  let manualPause = false;
  const tryPlay = () => { const p = v.play(); if (p && p.then) p.then(() => { fb.hidden = true; }).catch(() => { fb.hidden = false; }); };
  v.muted = true; setSndUi(); setPlayUi(false);
  v.addEventListener('play', () => { setPlayUi(true); fb.hidden = true; $$('video').forEach(o => { if (o !== v && !o.paused) o.pause(); }); });
  v.addEventListener('pause', () => setPlayUi(false));
  play.addEventListener('click', () => { if (v.paused) { manualPause = false; tryPlay(); } else { manualPause = true; v.pause(); } });
  fb.addEventListener('click', () => { manualPause = false; tryPlay(); });
  snd.addEventListener('click', () => { v.muted = !v.muted; setSndUi(); if (!v.muted && v.paused) { manualPause = false; tryPlay(); } });
  v.addEventListener('click', () => play.click());
  if (reduceMotion) { fb.hidden = false; return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.intersectionRatio >= .4) { if (!manualPause && v.paused) tryPlay(); }
    else if (!v.paused) v.pause();
  }), { threshold: [0, .4, .7] });
  io.observe(v);
}
setupVideo('#profilVideo', '#pvPlay', '#pvSound', '#pvFallback');
setupVideo('#trialVideo', '#tcPlay', '#tcSound', '#tcFallback');

/* ===== Modal Konfirmasi Pendaftaran PPDB (WhatsApp hanya setelah tindakan pengguna) ===== */
(function ppdbConfirm() {
  const open$ = $('#ppdbConfirm'), modal = $('#cfModal'); if (!open$ || !modal) return;
  const dialog = $('.cf-dialog', modal), input = $('#cfName'), err = $('#cfErr');
  const buildMessage = nama => [
    'Yth. Panitia PPDB SMP Muhammadiyah 7 Yogyakarta,', '',
    'Perkenalkan, saya ingin mengonfirmasi bahwa formulir pendaftaran PPDB Tahun Ajaran 2027/2028 telah saya isi.', '',
    'Berikut data calon peserta didik:', '',
    'Nama calon peserta didik: ' + nama, '',
    'Saya berharap pihak panitia dapat memeriksa dan memproses data pendaftaran tersebut.', '',
    'Terima kasih atas perhatian dan bantuannya.', '',
    'Hormat saya,', nama
  ].join('\n');
  function show() { modal.hidden = false; document.body.style.overflow = 'hidden'; requestAnimationFrame(() => { modal.classList.add('open'); input.focus(); }); }
  function hide(refocus = true) {
    modal.classList.remove('open'); document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, reduceMotion ? 0 : 300);
    if (refocus) open$.focus();
  }
  function go() {
    const nama = input.value.replace(/\s+/g, ' ').trim();
    if (nama.length < 3) { err.hidden = false; input.setAttribute('aria-invalid', 'true'); input.classList.add('is-invalid'); input.focus(); return; }
    const url = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(buildMessage(nama))}`;
   // Open WhatsApp in a new tab
window.open(url, '_blank', 'noopener,noreferrer');

// Close the popup without leaving the current website
hide(false);
  }
  open$.addEventListener('click', () => { err.hidden = true; input.classList.remove('is-invalid'); input.removeAttribute('aria-invalid'); show(); });
  input.addEventListener('input', () => { err.hidden = true; input.classList.remove('is-invalid'); input.removeAttribute('aria-invalid'); });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  $('#cfGo', modal).addEventListener('click', go);
  $('#cfBack', modal).addEventListener('click', () => hide());
  $('.wa-x', modal).addEventListener('click', () => hide());
  modal.addEventListener('click', e => { if (e.target === modal) hide(); });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); hide(); }
    if (e.key === 'Tab') {
      const f = $$('input,button', dialog).filter(x => x.offsetParent !== null), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }, true);
})();

/* ===== Dialog konfirmasi WhatsApp (tidak pernah membuka WA otomatis) ===== */
(function waConfirm() {
  const btn = $('#waFloat'), modal = $('#waModal'); if (!btn || !modal) return;
  let invoker = btn;
  const dialog = $('.wa-dialog', modal);
  function open(from) {
    invoker = from instanceof Element ? from : btn;
    modal.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { modal.classList.add('open'); $('#waGo', modal).focus(); });
  }
  function close(refocus = true) {
    modal.classList.remove('open'); document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, reduceMotion ? 0 : 300);
    if (refocus) invoker.focus();
  }
  $$('[data-wa-confirm]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(a); }));
  $('.wa-x', modal).addEventListener('click', () => close());
  $('#waCancel', modal).addEventListener('click', () => close());
  $('#waGo', modal).addEventListener('click', () => close(false));   /* tautan terbuka oleh klik pengguna */
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    if (e.key === 'Tab') {
      const f = $$('a[href],button', dialog).filter(x => x.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }, true);
})();

/* ===== Judul bermasker + foto clip-path ===== */
(function motionDetails() {
  const titles = $$('h2.section-title');
  titles.forEach(h => {
    if (reduceMotion) return;
    h.innerHTML = `<span class="t-line"><span class="t-in">${h.innerHTML}</span></span>`;
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add(e.target.matches('h2') ? 't-on' : 'in'); io.unobserve(e.target); }
  }), { threshold: .2 });
  titles.forEach(h => reduceMotion ? h.classList.add('t-on') : io.observe(h));
  /* elemen ber-clip-path tidak terdeteksi IntersectionObserver, jadi amati pembungkusnya */
  const clipIo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $('.reveal-clip', e.target).classList.add('in'); clipIo.unobserve(e.target); } }), { threshold: .15 });
  $$('.profile-photo').forEach(el => reduceMotion ? $('.reveal-clip', el).classList.add('in') : clipIo.observe(el));
})();

/* ===== Tombol Selengkapnya ===== */
const sejarah = $('#sejarahMore'), sejarahBtn = $('#sejarahBtn');
sejarah.addEventListener('shown.bs.collapse', () => sejarahBtn.textContent = 'Tampilkan lebih sedikit');
sejarah.addEventListener('hidden.bs.collapse', () => sejarahBtn.textContent = 'Selengkapnya');

/* ===== Scroll reveal (dipasang setelah konten dinamis dibuat) ===== */
const rv = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.timeline li').forEach((li, k) => { li.classList.add('reveal'); li.style.setProperty('--d', (k % 3) * 80 + 'ms'); });
$$('.row').forEach(row => [...row.children].filter(c => c.classList.contains('reveal')).forEach((c, k) => c.style.setProperty('--d', (k % 4) * 90 + 'ms')));
$$('.reveal').forEach(el => rv.observe(el));

/* ===== Pop-up informasi SPMB (sekali per sesi) ===== */
(function spmbPopup() {
  const modal = $('#spmbModal'); if (!modal) return;
  const dialog = $('.spmb-dialog', modal), KEY = 'spmbPopupSeen';
  let opener = null;
  const seen = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const mark = () => { try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* abaikan */ } };
  function open() {
    if (seen() || !lb.hidden) return;
    opener = document.activeElement;
    modal.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { modal.classList.add('open'); dialog.focus(); });
  }
  function close(goTop) {
    mark(); modal.classList.remove('open'); document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, reduceMotion ? 0 : 350);
    if (goTop) window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    else if (opener && opener.focus) opener.focus();
  }
  window.__openSpmb = open;
  $('.spmb-close', modal).addEventListener('click', () => close());
  $('#spmbExplore').addEventListener('click', () => close(true));
  $('#spmbGo').addEventListener('click', mark);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'Tab') {
      const f = $$('a[href],button', dialog).filter(x => x.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
