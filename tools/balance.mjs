// Prints a bot's game. Usage: node tools/balance.mjs [hand] [aim] [smart 1|0] [read] [verbose 1|0]
import { Game } from '../game/js/logic.js';
import { Bot } from '../game/js/bot.js';
import { DECADES } from '../game/js/data.js';
const [hand = 11, aim = 0.55, smart = 1, read = 5, say = 0] = process.argv.slice(2).map(Number); const g = new Game(); const b = new Bot(g, { hand, aim, smart: !!smart, read }); const t0 = Date.now();
const m = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`; let was = 0; let pulls = 0; let hand0 = 0; let d = 0; let eaten = 0;
while (g.time < 4 * 3600 && b.step()) if (g.d !== d) { console.log(`${DECADES[d].name} done at ${m(g.time)} (${m(g.time - was)}), ${g.pulls - pulls} pulls, ${((g.hand - hand0) / (g.pulls - pulls || 1)).toFixed(1)} a pull, goats ${Math.round(g.eaten - eaten)}, money ${Math.round(g.money)}  ${JSON.stringify(g.lv).replace(/"/g, '')}`); d = g.d; was = g.time; pulls = g.pulls; hand0 = g.hand; eaten = g.eaten; }
console.log(`${g.over ? 'finished' : 'NOT finished'} at ${m(g.time)} (${m(g.time - was)}), left ${g.left}, pulls ${g.pulls}, tears ${g.tears}, best ${g.best.toFixed(0)}, by goats ${Math.round(g.eaten)}, found ${g.found.length}, made in ${Date.now() - t0} ms`); if (say) for (const l of b.log) console.log(m(l.t).padStart(6), l.what);
