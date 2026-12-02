// Vaultword boot: read the seed, build the game, paint the screen, wire input.
// ?seed=N fixes the word set and the scramble. ?shot=start|play|end stages a
// screenshot scene instead of running the loop, then sets window.__shotReady.
import { BEST_KEY } from './config.js';
import { createGame } from './state.js';
import { render } from './render.js';
import { attachInput, attachKeyboard } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const stage = document.getElementById('stage');
const status = document.getElementById('status');
const game = createGame(seed);
try { game.best = Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0; } catch { game.best = 0; }

function rerender() {
  render(game, stage);
  attachInput(game, stage, rerender);
  status.textContent = game.screen === 'play'
    ? `Round ${game.round + 1} of 5. ${game.feedback}` : game.screen;
  if (game.screen === 'end' && game.score > game.best) {
    try { window.localStorage.setItem(BEST_KEY, String(game.score)); } catch { /* private mode */ }
    game.best = game.score;
  }
}
attachKeyboard(game, rerender);
if (shot) {
  stageShot(shot, game);
  rerender();
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
} else {
  rerender();
}
