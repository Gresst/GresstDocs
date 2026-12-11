// Captures WebApp screenshots for docs/img. Usage:
//   GRESST_USER=... GRESST_PASS=... npm run capture [-- nombre1 nombre2]
// Needs the WebApp running locally (default http://localhost:5173). Credentials: test account only, never committed.
import { chromium } from 'playwright';
import { mkdirSync, readdirSync, existsSync } from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const BASE = process.env.WEBAPP_URL ?? 'http://localhost:5173';
const USER = process.env.GRESST_USER;
const PASS = process.env.GRESST_PASS;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '../docs/img');
// Screens flagged `pii: true` show data of third parties: saved here (git-ignored), never in docs/img.
// Review them, blur with blur-pii.py and move them to docs/img by hand.
const DRAFT = path.resolve(HERE, '../.captures-draft');

// name -> docs/img/webapp-<name>.png. `auth:false` = before login.
const SCREENS = [
  { name: 'login', path: '/login', auth: false },
  { name: 'inicio', path: '/' },
  { name: 'recoleccion', path: '/recoleccion' },
  { name: 'recepcion', path: '/recepcion' },
  { name: 'tratamiento', path: '/treatment-list' },
  { name: 'solicitudes', path: '/administracion-solicitud' },
  { name: 'configuracion-persona', path: '/configuracion-persona', pii: true, blur: ['Identificación', 'Nombre', 'Dirección', 'Teléfono', 'Correo'] },
  { name: 'configuracion-vehiculo', path: '/configuracion-vehiculo' },
  { name: 'usuarios', path: '/cuenta/administrar/usuarios', pii: true, blur: ['Nombre', 'Apellido', 'Correo'] },
  { name: 'residuos', path: '/waste-class-list' },
  // Batch 2: pantallas con interacción. Nunca se guarda nada: solo se abren formularios/paneles/menús.
  { name: 'solicitud-nueva', path: '/request-list/new' },
  { name: 'transporte-ruta', path: '/recoleccion', steps: async (page) => { await page.locator('.ag-row .ag-group-contracted, .ag-row [aria-label*="xpand"]').first().click(); await page.waitForTimeout(600); } },
  { name: 'transporte-menu-fila', path: '/recoleccion', steps: async (page) => { await page.mouse.click(304, 444); await page.waitForTimeout(500); } },
  { name: 'recepcion-agregar-residuo', path: '/recepcion', steps: async (page) => { await page.getByRole('button', { name: /Agregar residuo/ }).first().click(); await page.waitForTimeout(800); } },
  // Batch 3
  { name: 'transporte-mapa', path: '/recoleccion', pii: true, wait: 'load', steps: async (page) => {
      try {
        // Route header (⋮ of the route, not of a stop row) -> "Ver mapa" navigates to the map page.
        const menuBtn = page.locator('.route-group button[aria-haspopup="menu"]').first();
        await menuBtn.waitFor({ timeout: 25000 });
        await menuBtn.click();
        await page.getByRole('menuitem', { name: /Ver mapa/ }).click();
        await page.waitForURL(/\/map|mapa/i, { timeout: 15000 }).catch(() => {});
        await page.getByText('Cargando operaciones').waitFor({ state: 'detached', timeout: 25000 }).catch(() => {});
        await page.locator('.gm-style').first().waitFor({ timeout: 25000 });
        await page.waitForTimeout(5000); // tiles + markers
      } catch (e) {
        // Leave evidence of what the page looked like when the step failed.
        await page.screenshot({ path: path.join(DRAFT, 'webapp-transporte-mapa-debug.png') }).catch(() => {});
        console.error('url at failure:', page.url());
        throw e;
      }
    } },
  { name: 'instalaciones', path: '/facility-list', pii: true, blur: ['Dirección', 'Teléfono', 'Correo'] },
  { name: 'roles', path: '/account-settings/roles' },
  { name: 'trazabilidad', path: '/consulta-trazabilidad', pii: true, wait: 'load', steps: async (page) => { await page.waitForTimeout(6000); } },
  { name: 'tableros', path: '/consulta-dashboard' },
  { name: 'terceros', path: '/third-parties', pii: true },
  { name: 'terceros-menu-fila', path: '/third-parties', pii: true, steps: async (page) => { await page.locator('.ag-row').first().getByRole('button', { name: /acciones|menú|⋮/i }).first().click(); await page.waitForTimeout(500); } },
  // Asistentes de IA (guía_asistentes). Needs the connector switched on for the test account.
  { name: 'asistentes-interruptor', path: '/account-settings/parameters', steps: async (page) => {
      const card = page.locator('form', { hasText: 'Asistentes de IA' });
      await card.waitFor({ timeout: 60000 }); // the first load after a cold start can take ~30 s
      await card.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await page.waitForTimeout(500);
    } },
  { name: 'asistentes-conectados', path: '/profile/security', steps: async (page) => {
      const card = page.getByText('Asistentes conectados').first();
      await card.waitFor({ timeout: 60000 });
      await card.evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await page.waitForTimeout(500);
    } },
];

const PROFILE = process.env.GRESST_PROFILE; // folder with a session saved by login-profile.mjs (no password needed)
if (!PROFILE && (!USER || !PASS)) throw new Error('Define GRESST_USER y GRESST_PASS (cuenta de prueba) o GRESST_PROFILE.');
const only = process.argv.slice(2);
mkdirSync(OUT, { recursive: true });
mkdirSync(DRAFT, { recursive: true });

// Playwright's cache rotates with other tools: if the pinned build is missing, use any cached Chromium.
function cachedChromium() {
  const dir = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  if (!existsSync(dir)) return undefined;
  const builds = readdirSync(dir).filter((d) => d.startsWith('chromium_headless_shell-')).sort().reverse();
  for (const b of builds) {
    for (const arch of ['chrome-headless-shell-mac-arm64', 'chrome-mac', 'chrome-headless-shell-mac-x64']) {
      const exe = path.join(dir, b, arch, 'chrome-headless-shell');
      const alt = path.join(dir, b, arch, 'headless_shell');
      if (existsSync(exe)) return exe;
      if (existsSync(alt)) return alt;
    }
  }
  return undefined;
}
const opts = { viewport: { width: 1440, height: 900 }, locale: 'es-CO', deviceScaleFactor: 1 };
const browser = PROFILE ? undefined : await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? cachedChromium() });
const ctx = PROFILE
  ? await chromium.launchPersistentContext(PROFILE, { ...opts, channel: 'chrome', headless: true })
  : await browser.newContext(opts);
const page = await ctx.newPage();
const shot = async (s) => {
  await page.goto(BASE + s.path, { waitUntil: 'domcontentloaded', timeout: 120000 });
  // Staging can take ~30 s after a cold start: wait for the page itself, then for the network to settle (best effort).
  await page.waitForSelector(s.auth === false ? '.login-form, #login-username' : 'main', { timeout: 120000 });
  if ((s.wait ?? 'networkidle') === 'networkidle') await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(800);
  // Hide the "single admin" banner and any hover highlight.
  await page.locator('[role=alert], .app-banner').getByRole('button').first().click({ timeout: 500 }).catch(() => {});
  await page.getByText('Tu cuenta depende de una sola persona').evaluate((el) => (el.closest('[role=alert]') ?? el.parentElement).remove()).catch(() => {});
  if (s.steps) await s.steps(page); // a failing step throws: the screen is NOT saved
  // Blur personal data columns (matched by header text) so docs only show anonymous-looking rows.
  for (const header of s.blur ?? []) {
    const colId = await page.locator('.ag-header-cell').filter({ hasText: header }).first().getAttribute('col-id').catch(() => null);
    if (colId) await page.addStyleTag({ content: `.ag-cell[col-id="${colId}"]{filter:blur(6px)}` });
    else console.warn('no blur target for', header);
  }
  await page.mouse.move(0, 0);
  await page.screenshot({ path: path.join(s.pii ? DRAFT : OUT, `webapp-${s.name}.png`) });
  console.log('ok', s.name);
};
const wanted = (s) => !only.length || only.includes(s.name);

for (const s of SCREENS.filter((s) => s.auth === false && wanted(s))) await shot(s);

if (!PROFILE) {
  await page.goto(BASE + '/login');
  await page.fill('#login-username', USER);
  await page.fill('#login-password', PASS);
  await page.click('button.login-form__submit');
  await page.waitForURL((u) => !u.pathname.includes('login'), { timeout: 20000 });
}

for (const s of SCREENS.filter((s) => s.auth !== false && wanted(s))) {
  try { await shot(s); } catch (e) { console.error('fail', s.name, e.message); }
}
await (browser ?? ctx).close();
