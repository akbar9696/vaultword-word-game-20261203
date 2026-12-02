// Vaultword renderer: turns game state into the screens the player sees.
// Every screen is plain DOM so its words stay crisp when shrunk for judging.
import { KEYBOARD_ROWS, POINTS_VAULT } from './config.js';
import { currentWord } from './state.js';

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function tile(letter, cls = '') {
  return `<span class="tile ${cls}">${esc(letter || '')}</span>`;
}
function topbar(game) {
  return `<div class="topbar"><div class="brand">VAULTWORD<small>CRACK THE ANAGRAM VAULT</small></div>`
    + `<div class="scorebox">SCORE <b>${game.score}</b><span>ROUND ${Math.min(game.round + 1, 5)} / 5 &nbsp; STREAK ${game.streak} &nbsp; BEST ${game.best}</span></div></div>`;
}
function vaultStrip(game) {
  let cells = '';
  for (let i = 0; i < 5; i += 1) {
    cells += game.keys[i] ? tile(game.keys[i], 'key') : tile('?', 'empty');
  }
  return `<div class="vaultstrip"><span class="lbl">VAULT KEYS</span>${cells}<span class="lbl">→ spell the vault word at the end</span></div>`;
}
function keyboard(game) {
  let html = '<div class="kbd">';
  for (const row of KEYBOARD_ROWS) {
    html += '<div class="krow">';
    for (const letter of row) {
      let cls = '';
      for (const g of game.guesses) {
        for (let i = 0; i < g.word.length; i += 1) {
          if (g.word[i] === letter) cls = g.marks[i];
        }
      }
      html += `<button class="kbtn ${cls}" data-letter="${letter}">${letter}</button>`;
    }
    html += '</div>';
  }
  html += '<div class="krow"><button class="kbtn wide" data-action="back">⌫ DELETE</button>'
    + '<button class="kbtn wide" data-action="enter">⏎ ENTER</button></div></div>';
  return html;
}
function howtoScreen(game) {
  return `${topbar(game)}<section class="panel"><h1>VAULTWORD</h1>`
    + `<p class="tagline">Five anagrams. Five key letters. One vault word to crack.</p>`
    + `<div class="rules">`
    + `<div class="rule"><b>1 · UNSCRAMBLE</b>Each round gives you scrambled letters and one clue. Type the word it spells. You get 3 guesses.</div>`
    + `<div class="rule"><b>2 · WIN A KEY</b>Every word you solve hands you its FIRST letter as a vault key. Miss a word, miss its key.</div>`
    + `<div class="rule"><b>3 · CRACK THE VAULT</b>At the end, arrange your 5 key letters into the secret vault word. Crack it for +${POINTS_VAULT} points.</div>`
    + `</div>`
    + `<p class="clue">Feedback on every guess: <span style="color:#3fbf6f">green</span> = right letter, right spot &nbsp;·&nbsp; <span style="color:#e8a13c">amber</span> = in the word, wrong spot &nbsp;·&nbsp; grey = not in the word.</p>`
    + `<button class="bigbtn" data-action="start">▶ START PLAYING</button>`
    + `<p class="hint">Controls: type with your keyboard, or click the letters on screen. ENTER submits a guess · ⌫ deletes a letter · a full round takes about 2–3 minutes.</p>`
    + `</section>`;
}
function playScreen(game) {
  const word = currentWord(game);
  let rows = '';
  for (const g of game.guesses) {
    rows += `<div class="guessrow"><span class="lbl">${g.word === word.answer ? '✓ SOLVED' : 'GUESS'}</span>`
      + g.word.split('').map((ch, i) => tile(ch, g.marks[i])).join('') + `</div>`;
  }
  const cur = game.current.padEnd(word.answer.length, ' ');
  const curRow = `<div class="current">${cur.split('').map((ch) => tile(ch.trim(), ch.trim() ? 'filled' : '')).join('')}</div>`;
  const done = game.guesses.some((g) => g.word === word.answer) || game.guesses.length >= 3;
  const nextBtn = done ? `<button class="bigbtn" data-action="next">${game.round === 4 ? 'OPEN THE VAULT →' : 'NEXT WORD →'}</button>` : '';
  return `${topbar(game)}<section class="panel"><div class="cols"><div>`
    + `<div class="roundline">ROUND ${game.round + 1} OF 5 — ${word.answer.length} LETTERS</div>`
    + `<p class="clue">Clue: <em>${esc(word.clue)}</em></p>`
    + `<div class="scramble">${game.scrambled.map((ch) => tile(ch)).join('')}</div>`
    + `${rows}${curRow}`
    + `<div class="feedback ${game.feedbackKind}">${esc(game.feedback)}</div>`
    + `${nextBtn}${keyboard(game)}`
    + `<p class="legend">Tile colours:<i class="g"></i>right spot<i class="a"></i>in the word<i class="x"></i>not in it</p>`
    + `</div><div class="side"><h3>YOUR VAULT KEYS</h3><div class="keylist">${game.keys.join(' ') || '— — — — —'}</div>`
    + `<p>Each solved word gives you its first letter. Five keys, unscrambled, spell the vault word. Solve fast: fewer guesses means more points.</p>`
    + `<p><b>Score so far:</b> ${game.score} points · ${game.solved} word${game.solved === 1 ? '' : 's'} solved.</p></div></div>`
    + `${vaultStrip(game)}</section>`;
}
function vaultScreen(game) {
  const cur = game.vaultGuess || game.current;
  const shown = cur.padEnd(game.set.vault.length, ' ');
  return `${topbar(game)}<section class="panel"><h2>🔐 THE VAULT</h2>`
    + `<p class="tagline">Your key letters: <b style="color:#f2c94c;font-size:24px;letter-spacing:6px">${game.keys.join(' ') || 'none'}</b> — unscramble them into one real word.</p>`
    + `<div class="current">${shown.split('').map((ch) => tile(ch.trim(), ch.trim() ? 'filled key' : '')).join('')}</div>`
    + `<div class="feedback ${game.feedbackKind}">${esc(game.feedback)}</div>`
    + `<p class="hint">Click a key letter to place it, or type any letter. Missing a key? Any letter can fill its slot — the vault word is a real English word.</p>`
    + `${keyboard(game)}`
    + `<p class="hint">ENTER cracks the vault · correct vault word = +${POINTS_VAULT} points.</p></section>`;
}
function endScreen(game) {
  const won = game.vaultWon;
  const rows = game.set.words.map((w, i) => {
    const key = game.keyByRound[i];
    return `<tr><td>Round ${i + 1} — ${w.answer}</td><td>${key ? 'key ' + key + ' ✓' : 'missed'}</td></tr>`;
  }).join('');
  return `${topbar(game)}<section class="panel"><h2>${won ? '🎉 VAULT CRACKED!' : 'The vault stays shut…'}</h2>`
    + `<p class="tagline">${won ? `You spelled <b style="color:#f2c94c">${game.set.vault}</b> — the vault opens!` : `The vault word was <b style="color:#f2c94c">${game.set.vault}</b>. Your guess: ${esc(game.vaultGuess || '—')}.`}</p>`
    + `<table class="score"><tr><td>Words solved</td><td>${game.solved} / 5</td></tr>`
    + `<tr><td>Key letters collected</td><td>${game.keys.length} / 5</td></tr>`
    + `<tr><td>Vault bonus</td><td>${won ? '+' + POINTS_VAULT : '+0'}</td></tr>${rows}</table>`
    + `<div class="total">FINAL SCORE: ${game.score}</div>`
    + `<p class="hint">Best score: ${Math.max(game.best, game.score)} · Played in ${game.elapsed}s · Press R or click below to play again with a new vault.</p>`
    + `<button class="bigbtn" data-action="restart">↻ PLAY AGAIN</button></section>`;
}
export function render(game, stage) {
  if (game.screen === 'howto') stage.innerHTML = howtoScreen(game);
  else if (game.screen === 'play') stage.innerHTML = playScreen(game);
  else if (game.screen === 'vault') stage.innerHTML = vaultScreen(game);
  else stage.innerHTML = endScreen(game);
}
