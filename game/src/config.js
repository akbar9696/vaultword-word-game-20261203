// Vaultword tuning: one place for every number the game balances on.
export const ROUNDS_PER_GAME = 5;
export const GUESSES_PER_ROUND = 3;
export const POINTS_SOLVE = 100;
export const POINTS_PER_GUESS_LEFT = 20;
export const POINTS_STREAK = 25;
export const POINTS_VAULT = 200;
export const BEST_KEY = 'vaultword.best';
export const KEYBOARD_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
// Seeded shuffle so ?seed=N always deals the same letters.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffleLetters(word, seed) {
  const rand = mulberry32(seed);
  const letters = word.split('');
  for (let i = letters.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  if (letters.join('') === word) [letters[0], letters[1]] = [letters[1], letters[0]];
  return letters;
}
