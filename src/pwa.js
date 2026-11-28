// PWA — CE19

// 1. SERVICE WORKER
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

// 2. TODO DENTRO DE IIFE para evitar return fuera de función
(function() {

function yaInstalada() {
  return window.matchMedia('(display-mode: standalone)').matches ||
         navigator.standalone === true;
}

if (yaInstalada()) return;

const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;

// 3. MODAL
document.body.insertAdjacentHTML('beforeend', `
<div id="pwa-overlay" style="display:none;position:fixed;inset:0;z-index:9999;
  background:rgba(42,15,0,.85);backdrop-filter:blur(8px);
  align-items:flex-end;justify-content:center;padding:1rem;
  font-family:'Lato',sans-serif;">
  <div style="background:#4e2300;width:100%;max-width:460px;
    border-top:3px solid #e85d04;position:relative;border-radius:0 0 6px 6px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#7a2800 0%,#4e2300 60%);
      padding:1.5rem 1.5rem 1rem;border-bottom:1px solid rgba(232,93,4,.2);">
      <button onclick="cerrarPWA()" style="position:absolute;top:.8rem;right:1rem;
        background:none;border:none;color:#d4a882;font-size:1.4rem;cursor:pointer;">✕</button>
      <div style="display:flex;align-items:center;gap:1rem;">
        <img src="./assets/ensenanzas/Icons/icon-192.png" style="width:60px;height:60px;
          border-radius:14px;border:2px solid rgba(232,93,4,.5);" alt="CE19">
        <div>
          <div style="font-family:'Cinzel',serif;color:#f48c06;font-size:1.05rem;font-weight:700;">
            Código Escondido 19</div>
          <div style="color:#d4a882;font-size:.78rem;margin-top:.2rem;">Instala la app gratis</div>
        </div>
      </div>
      <p style="color:#fff8f0;font-size:.88rem;line-height:1.6;margin:.9rem 0 0;">
        Accede a las enseñanzas, herramientas y el calendario Biblíco de 360 días
        directamente desde tu pantalla de inicio.</p>
    </div>
    <div style="padding:1.2rem 1.5rem 1.5rem;">
      <!-- ANDROID -->
      <div id="pwa-chrome">
        <button onclick="instalarPWA()" style="width:100%;background:#e85d04;color:#fff8f0;
          font-family:'Lato',sans-serif;font-weight:700;font-size:.95rem;padding:1rem;
          border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.6rem;">
          🤖 Instalar en Android
        </button>
        <p style="color:#d4a882;font-size:.75rem;text-align:center;margin:.6rem 0 0;">
          Sin Play Store · Gratis</p>
      </div>

      <!-- IPHONE siempre visible -->
      <div style="margin-top:.8rem;border-top:1px solid rgba(212,168,130,.2);padding-top:.8rem;">
        <p style="color:#f48c06;font-weight:700;font-size:.82rem;margin:0 0 .6rem;">
          🍏 iPhone / iPad — Instalar desde Safari:</p>
        <div style="display:flex;flex-direction:column;gap:.4rem;">
          <div style="display:flex;align-items:center;gap:.7rem;
            background:rgba(232,93,4,.1);padding:.5rem .8rem;">
            <span style="font-size:1.1rem;min-width:1.6rem;">1️⃣</span>
            <span style="color:#fff8f0;font-size:.8rem;">Toca <strong style="color:#f48c06;">Compartir ⬆️</strong> en Safari</span>
          </div>
          <div style="display:flex;align-items:center;gap:.7rem;
            background:rgba(232,93,4,.1);padding:.5rem .8rem;">
            <span style="font-size:1.1rem;min-width:1.6rem;">2️⃣</span>
            <span style="color:#fff8f0;font-size:.8rem;">Toca <strong style="color:#f48c06;">"Agregar a inicio"</strong></span>
          </div>
          <div style="display:flex;align-items:center;gap:.7rem;
            background:rgba(232,93,4,.1);padding:.5rem .8rem;">
            <span style="font-size:1.1rem;min-width:1.6rem;">3️⃣</span>
            <span style="color:#fff8f0;font-size:.8rem;">Toca <strong style="color:#f48c06;">"Agregar"</strong></span>
          </div>
        </div>
      </div>

      <!-- SEPARADOR DESKTOP -->
      <div style="margin:.8rem 0;text-align:center;color:#9a6a44;font-size:.75rem;
        border-top:1px solid rgba(212,168,130,.2);padding-top:.8rem;">
        También disponible para escritorio
      </div>

      <!-- WINDOWS -->
      <a href="https://github.com/adrian271187-a11y/Codigoescondido19/releases/download/app-desktop/CodigoEscondido19-windows.zip"
        style="display:flex;align-items:center;gap:.8rem;padding:.7rem 1rem;
        background:rgba(232,93,4,.08);border:1px solid rgba(232,93,4,.2);
        text-decoration:none;margin-bottom:.5rem;transition:background .2s;"
        onmouseover="this.style.background='rgba(232,93,4,.18)'"
        onmouseout="this.style.background='rgba(232,93,4,.08)'">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 23" width="30" height="30"><path fill="#e85d04" d="M0 0h11v11H0z"/><path fill="#e85d04" d="M12 0h11v11H12z"/><path fill="#e85d04" d="M0 12h11v11H0z"/><path fill="#e85d04" d="M12 12h11v11H12z"/></svg>
        <div>
          <div style="color:#f5c842;font-weight:700;font-size:.85rem;">Windows</div>
          <div style="color:#d4a882;font-size:.72rem;">Descargar app de escritorio (.zip)</div>
        </div>
      </a>

      <!-- MAC -->
      <a href="https://github.com/adrian271187-a11y/Codigoescondido19/releases/download/app-desktop/CodigoEscondido19-mac.zip"
        style="display:flex;align-items:center;gap:.8rem;padding:.7rem 1rem;
        background:rgba(232,93,4,.08);border:1px solid rgba(232,93,4,.2);
        text-decoration:none;transition:background .2s;"
        onmouseover="this.style.background='rgba(232,93,4,.18)'"
        onmouseout="this.style.background='rgba(232,93,4,.08)'">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 814 1000" width="26" height="30"><path fill="#e85d04" d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-115.8c-43.4-69.5-78.3-176.3-78.3-278.6 0-179.8 116.9-275.2 231.7-275.2 61.3 0 112.3 40.8 150.4 40.8 36.3 0 93.2-43.2 161.7-43.2 25.8 0 108.2 2.6 168.3 100.5zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/></svg>
        <div>
          <div style="color:#f5c842;font-weight:700;font-size:.85rem;">Mac</div>
          <div style="color:#d4a882;font-size:.72rem;">Descargar app de escritorio (.zip)</div>
        </div>
      </a>

      <button onclick="cerrarPWA()" style="width:100%;margin-top:.8rem;background:transparent;
        color:#d4a882;font-family:'Lato',sans-serif;font-size:.82rem;padding:.6rem;
        border:1px solid rgba(212,168,130,.3);cursor:pointer;">
        Ahora no
      </button>
    </div>
  </div>
</div>

<button id="pwa-fab" onclick="mostrarModal()" style="display:none;position:fixed;
  bottom:1.5rem;right:1.5rem;z-index:9000;background:#e85d04;color:#fff8f0;
  font-family:'Lato',sans-serif;font-weight:700;font-size:.78rem;
  padding:.7rem 1.2rem;border:none;cursor:pointer;
  box-shadow:0 4px 20px rgba(232,93,4,.5);">
  📲 Instalar app
</button>
`);

let deferredPrompt = null;

function configurarPlataforma() {
  document.getElementById('pwa-chrome').style.display = isIOS ? 'none' : 'block';
}

function mostrarModal() {
  if (yaInstalada()) return;
  configurarPlataforma();
  document.getElementById('pwa-overlay').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// Exponer globalmente para onclick en HTML
window.mostrarModal = mostrarModal;

window.cerrarPWA = function() {
  document.getElementById('pwa-overlay').style.display = 'none';
  document.body.style.overflow = '';
  sessionStorage.setItem('pwa-cerrado', '1');
  document.getElementById('pwa-fab').style.display = 'block';
};

window.instalarPWA = async function() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  deferredPrompt = null;
  cerrarPWA();
  document.getElementById('pwa-fab').style.display = 'none';
};

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('pwa-fab').style.display = 'block';
  if (!sessionStorage.getItem('pwa-cerrado')) {
    setTimeout(mostrarModal, 2000);
  }
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  document.getElementById('pwa-fab').style.display = 'none';
  document.getElementById('pwa-overlay').style.display = 'none';
});

if (isIOS && !sessionStorage.getItem('pwa-cerrado')) {
  setTimeout(mostrarModal, 2000);
}

document.getElementById('pwa-overlay').addEventListener('click', function(e) {
  if (e.target === this) cerrarPWA();
});

})(); // fin IIFE
