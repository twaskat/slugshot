# Slugshot • Moon Patrol

Fly out of a gun barrel, weave past floating astronauts, and hit the monster before it dodges. All 15 levels run in a browser with WebGL 2.

![Dreadmaw guarding the final stretch of the lunar course](dreadmaw.jpg)

## Play offline

Download the repository ZIP, extract it, and open [dist/index.html](dist/index.html) in your browser. The game runs from that single file with no server or installation.

| Action | Controls |
| --- | --- |
| Fire, retry, or advance | Space or the on-screen button |
| Steer after leaving the barrel | WASD, arrow keys, or drag |
| Pause or resume | P, Escape, or the on-screen control |

Cyan hearts mark astronauts. Give them room and stay clear of the pink crystal tips. From level 6 onward, flashing jetpacks warn you that an astronaut is about to boost. On level 15, hit Dreadmaw’s golden eye three times. A missed shot preserves your previous hits.

## Build from source

With Node.js and npm installed, run the following in the repository root.

```sh
npm ci
npm run build
```

Edit `game.js` for the Three.js scene, controls, collisions, and level logic. Edit `shell.html` for the menus and heads-up display. The build script bundles the game into `dist/index.html`. Rebuild and include the updated HTML when you change the source.

Three.js is distributed under the [MIT license](THREE-LICENSE.txt).

## Run on Railway

Deploy the repository root with `npm run build` as the build command and `npm start` as the start command. The server listens on `0.0.0.0` using Railway’s `PORT`. For a local preview, run `npm start` and open http://localhost:3000.
