# Serafina’s Butter Bash

[**Play Butter Bash**](https://butterbash.patchygrass.com/) · [GitHub Pages](https://batchprocess128.github.io/butter-bash/)

Flick a piece of butter into the toast’s mouth. Two hungry monsters want to steal it. How many bites can you land before you lose three hearts?

- **Touch or mouse** — Swipe up from the butter. Angle your throw to dodge the monsters.
- **Keyboard** — Aim with the left and right arrows. Press Space or ↑ to throw. Escape pauses the game.

Watch the dotted line as you aim. A red exclamation mark means a monster could catch the butter. Wait for a gap or try a different angle.

Land three bites in a row to fill the stars. Your next throw is **golden butter** and can fly straight through both monsters. You still have to aim for the mouth! Take your time. The stars never expire while you wait.

Open either link on a phone, tablet or computer. Your best score stays in that browser at that address. You can also download [the complete game](docs/index.html) and play offline.

## Make a change

The game, drawings and sound effects live in [docs/index.html](docs/index.html). Open that file in a browser to play. No build is needed.

For browser tests, use Node.js 24 and run the following commands.

```sh
npm ci
./node_modules/.bin/playwright install chromium webkit
npm test
```

A pull request that changes the game becomes a release when it merges to main. [How publishing works](.github/workflows/README.md)

A [Patchy Grass](https://butterbash.patchygrass.com/) game · [MIT license](LICENSE)
