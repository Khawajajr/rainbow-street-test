# Rainbow Street test

A 3D walk along about 235 metres of Rainbow Street in Amman. Local people walk, sell and play football. It is a look test for a game, not the finished game.

![The street at the start](screenshot.jpg)

## Controls

| | Computer | Phone |
|---|---|---|
| Move | Arrow keys or WASD | Round pad, bottom left |
| Run | Shift | |
| Jump | Space | Jump button |
| Look around | Drag | Drag |
| Zoom | Scroll | |
| Jump to another part of the street | Next spot button | Next spot button |

The first load is about 30 MB, so give it a moment. If it is slow, add `?low` to the end of the address for lighter graphics.

## Run it on your own computer

Opening `index.html` with a double click does not work, because browsers block the game files that way. You also need to be online.

1. Press **Code**, then **Download ZIP**, and unzip it.
2. Open a terminal in the unzipped folder.
3. Run `python3 -m http.server 8000` (on Windows, `py -m http.server 8000`). With Node.js instead, run `npx serve -l 8000`.
4. Open http://localhost:8000

## What is real and what is made up

The street shape, buildings and hills come from map data, but most building heights are guesses. Shops, signs, house fronts and the far hills are made up.

Licences and credits are in [CREDITS.md](CREDITS.md).
