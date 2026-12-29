// The game goes in this folder: mission steps, talking to people, tasks, score, end screen.
// The street (../street) only knows how to draw, move and collide. It must never import from here.
//
// What `world` gives you:
//   world.onStep(f)      f(dt) runs every frame
//   world.pos            the player's position in metres (x = east, z = south)
//   world.people.all     everyone on the street: each has .c.who, .x, .z, .role
//   world.go(place)      move the player to a place
//   world.loose          things that can be pushed, such as the football
export function startGame(world) {
  // Nothing here yet. See docs/PLAN.md and docs/PROMPTS.md.
}
