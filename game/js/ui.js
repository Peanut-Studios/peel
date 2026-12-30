// Everything written on the page: slips, shop, cards, the album. It reads the game and never changes it.
import { DECADES, TOOLS, COLS, ROWS, GW, SUB, PH, STREAK_MAX, W } from './data.js';
import { KEEPERS, THREADS, BY } from './story.js';
import { arts } from './layout.js';
import { drawBill } from './posters.js';

export const $ = (id) => document.getElementById(id); export const fmt = (n) => Math.floor(n).toLocaleString('en-US');
export const cash = (n) => (n < 1e4 ? fmt(n) : n < 1e6 ? `${(Math.floor(n / 100) / 10).toFixed(n < 1e5 ? 1 : 0).replace('.0', '')}k` : `${(n / 1e6).toFixed(2)}m`);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); const byId = Object.fromEntries(KEEPERS.map((k) => [k.id, k]));
const ICON = { album: '<path d="M4 6h13v17H4zM9 6V3h14v17h-6" fill="none" stroke="currentColor" stroke-width="2.6"/>', set: '<path d="M4 9h11M21 9h3M4 19h3M13 19h11" stroke="currentColor" stroke-width="2.6"/><circle cx="18" cy="9" r="3" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="10" cy="19" r="3" fill="none" stroke="currentColor" stroke-width="2.6"/>' };
const SHORT = { arm: (v) => `${v} deep`, bucket: (v) => (v ? `${v} wide` : 'none'), water: (v) => `${v}/s`, back: (v) => `${Math.round(v * 100)}%`, crate: (v) => `row ${v[0]}` }; const svg = (n) => `<svg viewBox="0 0 28 28" aria-hidden="true">${ICON[n]}</svg>`;

export class UI {
  constructor(app) { this.app = app; this.queue = []; this.cardAt = 0; this.shown = {}; this.thread = 'ground'; this.pick = null; this.fresh = 0; this.unread = new Set(); }
  get g() { return this.app.game; }
  get open() { return $('modal').classList.contains('on'); }
  set(id, text) { if (this.shown[id] !== text) { this.shown[id] = text; $(id).textContent = text; } }
  plate() {
    const g = this.g; this.set('left', fmt(g.left)); this.set('decade', g.over ? '1926' : g.dec.name); this.set('say', g.over ? 'Bare boards' : g.big ? 'Hold and pull to the right' : g.ready ? 'The paint is loose' : `${fmt(g.tooHeavy)} sheets until the paint is loose`); this.set('coins', cash(g.money)); this.set('streak', g.streak > 1 ? `${g.streak > 99 ? '99+' : g.streak} clean: × ${g.streakPay.toFixed(2)}` : 'old paper money');
    const m = `${g.found.length}|${this.fresh}`; if (this.shown.menu !== m) { this.shown.menu = m; $('menu').innerHTML = `<button data-act="album" class="${this.fresh ? 'new' : ''}" title="The posters worth keeping (Tab)">${svg('album')}Kept ${g.found.length} of ${KEEPERS.length}</button><button data-act="settings" title="Settings" aria-label="Settings">${svg('set')}</button>`; }
  }
  tools() {
    const g = this.g; const key = TOOLS.map((t) => { const c = g.cost(t.id); return `${g.lv[t.id]}${g.open(t.id) ? (c && g.money >= c ? 'c' : 'o') : 's'}`; }).join(); if (this.shown.tools === key) return; this.shown.tools = key;
    $('tools').innerHTML = TOOLS.map((t) => { const l = g.lv[t.id]; const c = g.cost(t.id); const open = g.open(t.id); const can = open && c && g.money >= c; const now = t.unit(t.v[l]); const tiny = (SHORT[t.id] || t.unit)(t.v[l]); return `<button class="tool ${!open ? 'shut' : !c ? 'max' : can ? 'can' : ''}" data-act="buy" data-id="${t.id}"><span class="a"><b>${t.name}</b></span><span class="cost">${!open ? (t.needs && g.d >= (t.from || 0) ? 'needs a goat' : `from the ${DECADES[t.from || 0].name}`) : `${c ? cash(c) : 'Done'}<i>${tiny === 'none' ? '' : tiny}</i>`}</span><span class="tip"><b>${esc(c ? t.names[l] : t.names[l - 1])}</b>${esc(t.say)}.${c ? `<i>${now} becomes ${t.unit(t.v[l + 1])}</i>` : ''}</span></button>`; }).join('');
  }
  action() { const g = this.g; const soak = g.lv.bucket && !g.wet && g.charge >= g.soakNeed && !g.over && !g.big; const key = `${g.ready && !g.big && !this.app.outro}|${soak}|${this.app.mode}|${g.over}|${this.app.outro ? 1 : 0}`; if (this.shown.action === key) return; this.shown.action = key; $('action').innerHTML = `${g.ready && !g.big && !this.app.outro ? `<button class="btn red" data-act="coat">Pull down ${g.d === DECADES.length - 1 ? g.dec.coatName : `the paint and all that is on it`}</button>` : ''}${soak && !this.app.outro ? `<button class="btn" data-act="soak" title="B">${this.app.mode === 'soak' ? 'Now click a spot on the fence' : 'Empty the bucket'}</button>` : ''}`; }
  // The fence as a strip: dark where paper still hangs, and the part in view.
  map(cam, force) { const g = this.g; const now = performance.now(); if (!force && now - (this.mapT || 0) < 120) return; this.mapT = now; const c = $('map'); const x = c.getContext('2d'); x.fillStyle = '#4a4036'; x.fillRect(0, 0, 365, 25); const L = g.dec.layers; if (!g.over) for (let i = 0; i < COLS; i++) for (let j = 0; j < ROWS; j++) { let s = 0; for (let k = 0; k < 6; k++) s = Math.max(s, g.h[Math.floor((j + (k % 3) / 3 + 0.16) * PH * SUB) * GW + Math.floor((i + (k < 3 ? 0.25 : 0.75)) * SUB)]); if (!s) continue; const q = s / L; x.fillStyle = `rgb(${Math.round(150 + 94 * q)},${Math.round(112 + 122 * q)},${Math.round(72 + 138 * q)})`; x.fillRect(i * 5, j * 5, 5, 5); } if (g.big) { x.fillStyle = '#c8321f'; x.fillRect(0, 0, (g.big.f / W) * 365, 25); } x.strokeStyle = '#c8321f'; x.lineWidth = 2; x.strokeRect(Math.max(1, cam.x * 5), 1, Math.min(363, cam.w * 5) - 1, 23); }

  // ------------------------------------------------------------- cards, one at a time
  picture(id, mw, mh) { const k = byId[id]; const list = arts(k.d); const s = Math.min(mw / k.w, mh / (k.h * 1.5)); const c = document.createElement('canvas'); const q = Math.min(2.5, Math.max(1, this.app.scale * (devicePixelRatio || 1))); c.width = Math.round(k.w * s * q); c.height = Math.round(k.h * 1.5 * s * q); c.style.width = `${k.w * s}px`; c.style.height = `${k.h * 1.5 * s}px`; c.className = 'bill-pic'; drawBill(c.getContext('2d'), k, k.d, (s * q) / 100, list.indexOf(k) + 1); return c; }
  words(k) { return `<h2>${esc(k.name)}</h2><div class="kind">${k.year}. ${esc(THREADS.find((t) => t.id === k.thread).name)}</div>${k.back ? `<div class="back"><small>Pencilled on the back by ${esc(BY[k.by])}</small><p class="${k.by}">${esc(k.back)}</p></div>` : ''}`; }
  cardKeep(id, thread) { const k = byId[id]; this.fresh++; this.unread.add(id); if (this.queue.length > 3) this.queue.shift(); this.queue.push({ k, thread, hold: 3400 + (k.back.length + k.b.length) * 22 }); this.next(); }
  next(force) {
    const now = performance.now(); clearTimeout(this.cardT); if (!this.queue.length) { if (force) this.close(); return; } const wait = $('card').classList.contains('on') && !force ? Math.max(0, this.cardAt - now) : 0; if (wait > 0) { this.cardT = setTimeout(() => this.next(), wait + 20); return; }
    const { k, thread, hold } = this.queue.shift(); const more = this.queue.length; const c = $('card'); c.innerHTML = `<button class="close" data-act="next" aria-label="Close">×</button>${this.words(k)}${thread ? `<div class="full">All of "${esc(THREADS.find((t) => t.id === thread).name)}" is found. Paper pays 5% more.</div>` : ''}${more ? `<div class="kind" style="margin-top:8px">${more} more, or open the album</div>` : ''}`; c.prepend(this.picture(k.id, 272, 236)); c.classList.add('on', 'paper'); this.cardAt = now + hold; clearTimeout(this.hideT); this.hideT = setTimeout(() => { if (!this.queue.length && !c.matches(':hover')) this.close(); }, hold + 7000); if (more) this.cardT = setTimeout(() => this.next(), hold + 20);
  }
  close() { $('card').classList.remove('on'); }

  // ------------------------------------------------------------- the album
  album(thread = this.thread, pick = null) {
    this.thread = thread; const g = this.g; this.fresh = 0; const n = (t) => t.all.filter((id) => g.has(id)).length; const t = THREADS.find((q) => q.id === thread); const sel = pick && g.has(pick) ? pick : t.all.find((id) => g.has(id)); const keep = $('wall')?.scrollTop || 0;
    this.modal(`<div id="threads"><h2>Kept</h2>${THREADS.map((q) => `<button data-act="thread" data-id="${q.id}" class="${q === t ? 'on' : ''}"><b>${esc(q.name)}<i style="font-style:normal">${n(q)}/${q.all.length}</i></b><span>${q.all.some((id) => this.unread.has(id)) ? 'Something new' : esc(q.about)}</span></button>`).join('')}</div><div id="wall"></div><div class="big-card" id="big"><button class="close" data-act="closeModal" aria-label="Close">×</button></div>`, 'wide');
    for (const id of t.all) { const k = byId[id]; if (g.has(id)) { const b = document.createElement('button'); b.dataset.act = 'pick'; b.dataset.id = id; b.className = id === sel ? 'on' : ''; const c = this.picture(id, 210, 128); c.className = ''; b.append(c, this.unread.has(id) ? `${k.year}, new` : String(k.year)); if (id === sel) this.unread.delete(id); $('wall').append(b); } else { const s = Math.min(210 / k.w, 128 / (k.h * 1.5)); const e = document.createElement('div'); e.className = 'gap'; e.style.width = `${k.w * s}px`; e.style.height = `${k.h * 1.5 * s}px`; e.textContent = DECADES[k.d].name; $('wall').append(e); } } if (pick) $('wall').scrollTop = keep;
    if (sel) { const e = document.createElement('div'); e.innerHTML = this.words(byId[sel]); $('big').append(this.picture(sel, 274, 330), e); } else $('big').insertAdjacentHTML('beforeend', `<p class="fine" style="margin-top:26px">Nothing from this one yet. Peel on. Anything worth keeping is kept by itself.</p>`);
  }
  modal(html, cls = '') { $('sheet').className = `paper on ${cls}`; $('sheet').innerHTML = html; $('modal').classList.add('on'); }
  closeModal() { $('modal').classList.remove('on'); this.app.wake?.(); }

  // ------------------------------------------------------------- small words
  float(text, x, y) { const f = $('floats'); if (f.childElementCount > 9) f.firstChild.remove(); const e = document.createElement('div'); e.className = 'float'; e.textContent = text; e.style.left = `${x}px`; e.style.top = `${y}px`; f.append(e); setTimeout(() => e.remove(), 1250); }
  cheer(big, small, ms = 2600) { $('cheer').innerHTML = `<b>${esc(big)}</b><span>${esc(small)}</span>`; $('cheer').classList.add('on'); clearTimeout(this.cheerT); this.cheerT = setTimeout(() => $('cheer').classList.remove('on'), ms); }
  hint(id, text) { if (this.shown.hint === id) return; this.shown.hint = id; if (text) $('hint').textContent = text; $('hint').classList.toggle('on', !!text); }
  tag(text, x, y, tight) { const e = $('tag'); if (!text) { if (this.shown.tag) { this.shown.tag = ''; e.classList.remove('on'); } return; } if (this.shown.tag !== text) { this.shown.tag = text; e.textContent = text; e.classList.add('on'); } e.classList.toggle('tight', !!tight); e.style.transform = `translate(${Math.round(x + 18)}px, ${Math.round(y - 30)}px)`; }
}
export { STREAK_MAX };
