// Moreh Derech NEXT — version ordinateur (Windows .exe).
// La fenêtre ouvre le site publié (GitHub Pages) : l'appli est donc toujours à jour.
// Sans Internet, chaque fichier du site est servi depuis la copie embarquée dans l'installeur,
// sous la même adresse — la progression (⭐, erreurs, records) reste donc la même en ligne et hors ligne.
const { app, BrowserWindow, shell, net, protocol, session } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

const ORIGIN = 'https://lebrati58.github.io';
const BASE = '/moreh-derech-next/';
const HOME = ORIGIN + BASE + 'index.html?source=desktop';
const SITE = app.isPackaged ? path.join(process.resourcesPath, 'site') : path.join(__dirname, '..', 'public');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream',
  '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8', '.geojson': 'application/geo+json', '.pdf': 'application/pdf',
};

function isOurs(u) {
  try { const url = new URL(u); return url.origin === ORIGIN && url.pathname.startsWith(BASE); } catch { return false; }
}

// Fichier de la copie embarquée correspondant à une adresse du site (null si l'adresse sort du dossier).
function localFile(u) {
  let rel = decodeURIComponent(new URL(u).pathname.slice(BASE.length));
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  const file = path.resolve(SITE, rel);
  return file === SITE || file.startsWith(SITE + path.sep) ? file : null;
}

async function serveLocal(u) {
  const file = localFile(u);
  if (!file) return new Response('', { status: 403 });
  try {
    const data = await fs.readFile(file);
    return new Response(data, { headers: { 'content-type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'x-mdn-offline': '1' } });
  } catch { return new Response('', { status: 404 }); }
}

async function handle(request) {
  try {
    return await net.fetch(request, { bypassCustomProtocolHandlers: true });
  } catch (err) {
    if (request.method === 'GET' && isOurs(request.url)) return serveLocal(request.url);
    throw err;
  }
}

function guard(contents) {
  // Les liens externes (Drive, WhatsApp, Wikipédia…) s'ouvrent dans le navigateur de l'ordinateur.
  const external = (u) => { if (/^(https?|mailto|tel|whatsapp):/i.test(u)) shell.openExternal(u); };
  contents.setWindowOpenHandler(({ url }) => {
    if (isOurs(url)) return { action: 'allow', overrideBrowserWindowOptions: { autoHideMenuBar: true, backgroundColor: '#081027' } };
    external(url); return { action: 'deny' };
  });
  contents.on('will-navigate', (e, url) => { if (!isOurs(url)) { e.preventDefault(); external(url); } });
  contents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    const win = BrowserWindow.fromWebContents(contents);
    if (input.key === 'F11' && win) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    else if (input.key === 'F5' || (input.control && input.key.toLowerCase() === 'r')) { contents.reload(); e.preventDefault(); }
    else if (input.alt && input.key === 'ArrowLeft' && contents.navigationHistory.canGoBack()) { contents.navigationHistory.goBack(); e.preventDefault(); }
    else if (input.alt && input.key === 'ArrowRight' && contents.navigationHistory.canGoForward()) { contents.navigationHistory.goForward(); e.preventDefault(); }
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 380, minHeight: 600,
    backgroundColor: '#081027', autoHideMenuBar: true, title: 'Moreh Derech NEXT',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.removeMenu();
  win.loadURL(HOME);
  return win;
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.on('web-contents-created', (_e, contents) => guard(contents));
  app.whenReady().then(() => {
    protocol.handle('https', handle);
    const allowed = new Set(['media', 'geolocation', 'fullscreen', 'pointerLock', 'notifications', 'clipboard-sanitized-write']);
    session.defaultSession.setPermissionRequestHandler((wc, permission, cb, details) =>
      cb(allowed.has(permission) && isOurs(details.requestingUrl || wc.getURL())));
    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on('window-all-closed', () => app.quit());
}

module.exports = { isOurs, localFile, ORIGIN, BASE };
