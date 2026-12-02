# vaultword-word-game-20261203

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/akbar9696/vaultword-word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/akbar9696/vaultword-word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Vaultword — crack the anagram vault: five anagrams, five key letters, one vault word. Each round gives you scrambled letters and one clue; type the word it spells (3 guesses, Wordle-style feedback on every guess: green = right letter in the right spot, amber = in the word, grey = not in the word). Every word you solve hands you its FIRST letter as a vault key. At the end, arrange your 5 key letters into the secret vault word (MODEL, PROSE or TRACE, depending on the seed) and crack the vault for +200 points. A full game takes about 2–3 minutes.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome (or open `game/index.html` directly). No network request, no build step, no libraries. Type with your keyboard or click the on-screen letters; ENTER submits a guess, Backspace deletes, R restarts after the final score. `?seed=N` fixes the word set and the scramble; `?shot=start|play|end&seed=1` stages the three screenshot scenes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qwd7g3ag&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
