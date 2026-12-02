// Screenshot scenes behind ?shot=start|play|end. Each scene drives the REAL
// game forward with real guesses, so the frame is what a player truly sees
// and the same seed always gives the same frame. The scenes read the word
// set the seed dealt, never a hard-coded word, so any seed stages correctly.
import { nextRound, submitGuess, submitVault } from './state.js';

function wrongGuess(answer) {
  // The answer spelled backwards: same letters, wrong order, so the
  // feedback tiles show a real mix of green, amber and grey.
  return answer.split('').reverse().join('');
}
function solveRound(game) {
  submitGuess(game, game.set.words[game.round].answer);
}

export function stageShot(name, game) {
  if (name === 'play') {
    game.screen = 'play';
    // Round 1: one wrong guess first, then the right word — feedback visible.
    submitGuess(game, wrongGuess(game.set.words[0].answer));
    solveRound(game);
    nextRound(game);
    // Round 2: one wrong guess, then two letters typed — feedback tiles visible.
    submitGuess(game, wrongGuess(game.set.words[1].answer));
    game.current = game.set.words[1].answer.slice(0, 2);
    return;
  }
  if (name === 'end') {
    game.screen = 'play';
    for (let i = 0; i < 5; i += 1) {
      solveRound(game);
      if (game.round < 4) nextRound(game);
    }
    nextRound(game);
    game.current = game.set.vault;
    submitVault(game, game.current);
    game.elapsed = 147; // a real full game takes about two and a half minutes
    return;
  }
  game.screen = 'howto';
}
