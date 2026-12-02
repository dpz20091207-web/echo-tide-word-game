# echo-tide-word-game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dpz20091207-web/echo-tide-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dpz20091207-web/echo-tide-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Echo Tide** — a 90-second word-chain game. Build words from 7 letter tiles; the
last letter of each word becomes your *echo*, and starting the next word with it
scores double and grows your combo. Used tiles refill with fresh letters, a gold
tile scores ×3, and rotating quests pay bonuses. Reach 900 points before the
tide runs out.

## How to play

- Click tiles or type letters to build a word of 3+ letters.
- **Enter** submits, **Backspace** undoes, **Space** shuffles, **Esc** clears.
- Chain echoes (BRIGHT → TIDE → ECHO → OCEAN) for ×2 and combo growth.
- Longer words and rare letters (J, Q, X, Z) score more; 3 hints per round.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve the `game/` folder with any static HTTP server and open `index.html`.
No install, no network, no external assets.

---

<sub>Entered on [make.fun](https://make.fun/?ref=2mtm2bhn&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
