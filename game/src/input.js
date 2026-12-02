// Vaultword input: physical keyboard plus the on-screen keyboard and buttons.
// One handler, attached once per screen render by main.js.
import { currentWord, nextRound, submitGuess, submitVault } from './state.js';

export function attachInput(game, stage, rerender) {
  stage.querySelectorAll('[data-letter]').forEach((btn) => {
    btn.addEventListener('click', () => typeLetter(game, btn.dataset.letter, rerender));
  });
  stage.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => doAction(game, btn.dataset.action, rerender));
  });
}
function maxLen(game) {
  return game.screen === 'vault' ? game.set.vault.length : currentWord(game).answer.length;
}
function typeLetter(game, letter, rerender) {
  if (game.screen !== 'play' && game.screen !== 'vault') return;
  if (game.screen === 'play' && (game.guesses.some((g) => g.word === currentWord(game).answer) || game.guesses.length >= 3)) return;
  if (game.current.length < maxLen(game)) { game.current += letter; rerender(); }
}
function doAction(game, action, rerender) {
  if (action === 'start') { game.screen = 'play'; game.startedAt = Date.now(); rerender(); return; }
  if (action === 'next') { nextRound(game); rerender(); return; }
  if (action === 'restart') { window.location.search = ''; return; }
  if (action === 'back') { game.current = game.current.slice(0, -1); rerender(); return; }
  if (action === 'enter') {
    if (game.screen === 'play') submitGuess(game, game.current);
    else if (game.screen === 'vault') submitVault(game, game.current);
    rerender(); return;
  }
}
export function attachKeyboard(game, rerender) {
  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (game.screen === 'howto' && (event.code === 'Space' || event.code === 'Enter')) { game.screen = 'play'; game.startedAt = Date.now(); rerender(); return; }
    if (game.screen === 'end' && event.code === 'KeyR') { window.location.search = ''; return; }
    if (game.screen === 'play' && event.code === 'Enter' && (game.guesses.some((g) => g.word === currentWord(game).answer) || game.guesses.length >= 3)) { nextRound(game); rerender(); return; }
    if (/^Key[A-Z]$/.test(event.code)) typeLetter(game, event.code.slice(3), rerender);
    else if (event.code === 'Backspace') doAction(game, 'back', rerender);
    else if (event.code === 'Enter') doAction(game, 'enter', rerender);
  });
}
