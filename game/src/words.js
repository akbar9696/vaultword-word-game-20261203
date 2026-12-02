// Vaultword word sets. Each set is 5 answers whose FIRST letters unscramble
// into the vault word: that is the twist, so the sets are hand-built, never
// random: a random draw could not spell a real vault word.
//   MODEL <- LIGHT, OCEAN, MUSIC, EARTH, DANCE
//   PROSE <- STONE, OCEAN, PEARL, EAGLE, RAIN
//   TRACE <- TIGER, RAIN, APPLE, CLOUD, EAGLE
export const VAULT_SETS = [
  {
    vault: 'MODEL',
    words: [
      { answer: 'LIGHT', clue: 'It shines in the dark, and chases the night away.' },
      { answer: 'OCEAN', clue: 'Most of Earth is covered by this salty water.' },
      { answer: 'MUSIC', clue: 'A melody you can hum, played on an instrument.' },
      { answer: 'EARTH', clue: 'The planet we live on, third from the Sun.' },
      { answer: 'DANCE', clue: 'Move your body to the beat of a song.' },
    ],
  },
  {
    vault: 'PROSE',
    words: [
      { answer: 'STONE', clue: 'A hard piece of rock, heavy in your hand.' },
      { answer: 'OCEAN', clue: 'Vast salty water where whales swim.' },
      { answer: 'PEARL', clue: 'A pale gem that grows inside a shell.' },
      { answer: 'EAGLE', clue: 'A bird of prey with the sharpest eyes in the sky.' },
      { answer: 'RAIN', clue: 'Water that falls from clouds on a grey day.' },
    ],
  },
  {
    vault: 'TRACE',
    words: [
      { answer: 'TIGER', clue: 'A striped big cat that hunts in the jungle.' },
      { answer: 'RAIN', clue: 'Umbrellas are made for this falling water.' },
      { answer: 'APPLE', clue: 'A red fruit that keeps the doctor away.' },
      { answer: 'CLOUD', clue: 'A white shape drifting high in the sky.' },
      { answer: 'EAGLE', clue: 'It soars above the mountains, hunting below.' },
    ],
  },
];
export function pickSet(seed) {
  return VAULT_SETS[((seed % VAULT_SETS.length) + VAULT_SETS.length) % VAULT_SETS.length];
}
