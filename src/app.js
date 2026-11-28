import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase.js";

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

// ── CARGAR POSTS — todos públicos sin restricción ──
async function cargarPosts() {
  const grid = document.getElementById('posts-grid');
  if (!grid) return;
  try {
    const q = query(collection(db, 'posts'), orderBy('fecha', 'desc'));
    const snap = await getDocs(q);
    if (snap.empty) {
      grid.innerHTML = '<p class="loading">Próximamente nuevo contenido.</p>';
      return;
    }
    const posts = [];
    snap.forEach(d => posts.push({ id: d.id, ...d.data() }));
    grid.innerHTML = posts.map(renderPost).join('');
  } catch (err) {
    grid.innerHTML = '<p class="loading">Error cargando contenido.</p>';
    console.error(err);
  }
}

function renderPost(p) {
  const fecha = p.fecha?.toDate
    ? p.fecha.toDate().toLocaleDateString('es-ES', { day:'numeric', month:'long', year:'numeric' })
    : '';

  let videoHtml = '';
  if (p.youtube) {
    const vid = extraerYouTubeId(p.youtube);
    if (vid) videoHtml = `<div class="post-video"><iframe src="https://www.youtube.com/embed/${vid}" allowfullscreen loading="lazy"></iframe></div>`;
  } else if (p.tiktok) {
    const tid = extraerTikTokId(p.tiktok);
    if (tid) videoHtml = `<div class="post-video"><iframe src="https://www.tiktok.com/embed/${tid}" allowfullscreen loading="lazy"></iframe></div>`;
  }

  return `<div class="post-card">
    ${videoHtml}
    <div class="post-body">
      <div class="post-title">${escHTML(p.titulo)}</div>
      <p class="post-text">${escHTML(p.texto || '')}</p>
      <p class="post-fecha">${fecha}</p>
    </div>
  </div>`;
}

function extraerYouTubeId(url) {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}
function extraerTikTokId(url) {
  const m = url.match(/video\/(\d+)/);
  return m ? m[1] : null;
}
function escHTML(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

cargarPosts();

// ── ESTRELLAS HERO ──
const canvas = document.getElementById('stars');
if (canvas) {
  const ctx = canvas.getContext('2d');
  function resizeC() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resizeC();
  window.addEventListener('resize', resizeC);

  const stars = Array.from({length: 180}, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 1.3 + .2,
    a: Math.random() * Math.PI * 2,
    speed: Math.random() * .005 + .002
  }));

  const sparkles = Array.from({length: 18}, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 2.5 + 1.5,
    a: Math.random() * Math.PI * 2,
    speed: Math.random() * .008 + .003
  }));

  function drawCross(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.globalAlpha = alpha;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      const grad = ctx.createLinearGradient(0, 0, 0, -size * 3);
      grad.addColorStop(0, 'rgba(255,240,180,1)');
      grad.addColorStop(1, 'rgba(255,240,180,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = size * .6;
      ctx.lineCap = 'round';
      ctx.lineTo(0, -size * 3);
      ctx.stroke();
    }
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(0, 0, size * .8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,248,210,1)';
    ctx.fill();
    ctx.restore();
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += s.speed;
      const alpha = .1 + .5 * Math.abs(Math.sin(s.a));
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,220,160,${alpha})`;
      ctx.fill();
    });
    sparkles.forEach(s => {
      s.a += s.speed;
      const alpha = Math.max(0, Math.sin(s.a));
      if (alpha > 0.05) drawCross(s.x * canvas.width, s.y * canvas.height, s.r, alpha * .9);
      if (s.a > Math.PI * 2) { s.a = 0; s.x = Math.random(); s.y = Math.random(); s.r = Math.random() * 2.5 + 1.5; }
    });
    requestAnimationFrame(drawStars);
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) drawStars();
}
