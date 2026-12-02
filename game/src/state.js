// Vaultword state: the whole game as plain data, no DOM in here.
// Screens: howto -> play (5 anagram rounds) -> vault -> end.
import { GUESSES_PER_ROUND, POINTS_PER_GUESS_LEFT, POINTS_SOLVE, POINTS_STREAK, POINTS_VAULT, ROUNDS_PER_GAME, shuffleLetters } from './config.js';
import { pickSet } from './words.js';

export function createGame(seed) {
  const set = pickSet(seed);
  return {
    seed, set, screen: 'howto', round: 0, score: 0, streak: 0,
    solved: 0, keys: [], keyByRound: ['', '', '', '', ''], guesses: [], current: '',
    scrambled: shuffleLetters(set.words[0].answer, seed + 11),
    feedback: 'Unscramble the letters. 3 guesses per word.',
    feedbackKind: '', vaultGuess: '', vaultDone: false, vaultWon: false,
    revealed: '', startedAt: Date.now(), elapsed: 0, best: 0,
  };
}
export function currentWord(game) { return game.set.words[game.round]; }
export function roundOver(game) { return game.guesses.length >= GUESSES_PER_ROUND; }

// Wordle-style marks for one guess against the answer: green = right letter
// in the right spot, amber = letter in the word, grey = not in the word.
export function markGuess(guess, answer) {
  const marks = Array(guess.length).fill('grey');
  const left = {};
  for (let i = 0; i < answer.length; i += 1) {
    if (guess[i] === answer[i]) marks[i] = 'green';
    else left[answer[i]] = (left[answer[i]] ?? 0) + 1;
  }
  for (let i = 0; i < guess.length; i += 1) {
    if (marks[i] === 'green') continue;
    if (left[guess[i]] > 0) { marks[i] = 'amber'; left[guess[i]] -= 1; }
  }
  return marks;
}

export function submitGuess(game, word) {
  const guess = word.toUpperCase();
  const answer = currentWord(game).answer;
  if (game.screen !== 'play' || guess.length !== answer.length) return false;
  if (game.guesses.some((g) => g.word === guess)) { game.feedback = 'You already tried that word.'; game.feedbackKind = 'bad'; return false; }
  const marks = markGuess(guess, answer);
  game.guesses.push({ word: guess, marks });
  game.current = '';
  if (guess === answer) {
    const left = GUESSES_PER_ROUND - game.guesses.length;
    const bonus = POINTS_PER_GUESS_LEFT * left + (game.streak > 0 ? POINTS_STREAK : 0);
    game.score += POINTS_SOLVE + bonus;
    game.streak += 1; game.solved += 1;
    game.keys.push(answer[0]);
    game.keyByRound[game.round] = answer[0];
    game.feedback = `Correct! +${POINTS_SOLVE + bonus} points. Key letter ${answer[0]} goes to the vault.`;
    game.feedbackKind = 'good';
    game.revealed = '';
    return true;
  }
  game.streak = 0;
  if (game.guesses.length >= GUESSES_PER_ROUND) {
    game.revealed = answer;
    game.feedback = `Out of guesses. The word was ${answer}. No key letter this round.`;
    game.feedbackKind = 'bad';
  } else {
    game.feedback = `${GUESSES_PER_ROUND - game.guesses.length} guess${GUESSES_PER_ROUND - game.guesses.length === 1 ? '' : 'es'} left. Green = right spot, amber = in the word.`;
    game.feedbackKind = 'bad';
  }
  return true;
}

export function nextRound(game) {
  if (game.round + 1 >= ROUNDS_PER_GAME) {
    game.screen = 'vault';
    game.feedback = 'Arrange your key letters into the vault word. Missing keys? Type any letter.';
    game.feedbackKind = '';
    return;
  }
  game.round += 1;
  game.guesses = []; game.current = ''; game.revealed = '';
  game.scrambled = shuffleLetters(currentWord(game).answer, game.seed + 11 + game.round * 7);
  game.feedback = 'Unscramble the letters. 3 guesses per word.';
  game.feedbackKind = '';
}

export function submitVault(game, word) {
  const guess = word.toUpperCase();
  if (game.screen !== 'vault' || guess.length !== game.set.vault.length) return false;
  game.vaultGuess = guess;
  game.vaultDone = true;
  game.elapsed = Math.round((Date.now() - game.startedAt) / 1000);
  if (guess === game.set.vault) {
    game.vaultWon = true;
    game.score += POINTS_VAULT;
  }
  game.screen = 'end';
  return true;
}
