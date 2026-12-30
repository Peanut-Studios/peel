// Pictures of all bills of a decade, to look at. Usage: node tools/sheet.mjs [decade 0..10 | all] [scale]   writes build/sheets/
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); const server = await serve('.'); const browser = await chromium.launch(); fs.mkdirSync('build/sheets', { recursive: true }); const which = process.argv[2] && process.argv[2] !== 'all' ? [Number(process.argv[2])] : [...Array(11).keys()];
for (const d of which) { const page = await browser.newPage({ viewport: { width: 1500, height: 900 } }); page.on('console', (m) => console.log(m.text())); page.on('pageerror', (e) => { console.error(String(e)); process.exitCode = 1; }); await page.goto(`http://127.0.0.1:${server.address().port}/tools/sheet.html?d=${d}&k=${process.argv[3] || 0.8}`); await page.waitForSelector('[data-ready]', { timeout: 20000 }).catch(() => {}); await page.screenshot({ path: `build/sheets/${d}.png`, fullPage: true }); await page.close(); }
await browser.close(); server.close();
