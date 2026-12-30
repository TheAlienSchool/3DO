# The lantern world

One landscape stands behind every page. A single candle burns at its centre, and every page is a place on the hills around it.

## What Three Days Off asks for

- **Message:** Three Days Off prepares us for what matters. The light we carry, and what it can become. Rest is activism.
- **Practice:** Pause (mind), Breathe (body), Observe (spirit), then Lantern, Lighthouse, Network.
- **Look:** warm cream, deep brown, sage, ocean teal, lantern gold. Folded paper, lit from inside.
- **Sound:** the site had none. It now has one, made live from the shared breath.

## What we learned from igloo.inc

The site itself was out of reach from the build machine, so this comes from write-ups, and details are second-hand.

| igloo.inc | What it teaches | Our own answer |
|---|---|---|
| One real-time 3D scene, and scroll moves the camera | A page can be a journey | Seven chapters walk around one lantern |
| Each project frozen in its own procedurally grown ice block | Content can be an object | Each page is a folded paper sculpture |
| Frost, displacement and colour split between scenes | A transition can be a material | A veil of paper fibre and warm light |
| Particles form figures | Small things can gather meaning | Embers leave one place and settle on the next |
| Interface drawn in WebGL | Total visual control | We chose the opposite: real text, so it can be read, translated, enlarged and spoken |

Cold and spectacle became warmth and rest. All code, shapes and sounds here are our own.

Sources: [Frontend Design Basics](https://frontenddesignbasics.vercel.app/docs/cases/igloo-inc),
[webgpu.com](https://webgpu.com/showcase/igloo-inc-procedural-crystals/),
[rickcreates](https://rickcreates.com/design/r/2024-07-23-igloo-inc),
[Awwwards 2024](https://www.awwwards.com/annual-awards-2024/site-of-the-year),
[Bureaux case study](https://awwwards.com/igloo-inc-case-study.html).

## The Clarity Bridge, built in

| Bridge | Where it lives |
|---|---|
| Rope Bridge: arrive in the body | Feet on the floor, shoulders settled, then hold for one four-second breath to light the candle |
| Golden Gate: see where we are | The Map and its legend, on the homepage and at the top of every page |
| Brooklyn: an easy pace | The four-second hold, and chapters that rest before they move. A one-tap way through is always there |
| Camelback: keep something | A three-line journal that becomes a lantern card or a text file |

## Where to change things

| To change | Open |
|---|---|
| Places, names and the pages within them | `src/world/places.ts` |
| Chapter words | `src/components/Journey.tsx` |
| Camera positions for the chapters | `JOURNEY` in `src/world/engine.ts` |
| The sculptures | `src/world/sculptures.ts` |
| Lantern shades and cut-outs | `src/world/lantern.ts`, and `cutout` in `src/world/glsl.ts` |
| Chords and sounds | `src/world/sound.ts` |
| Voice, colours and glossary | `src/lib/creativeContext.ts`, shown at `/creative-context` |

A new page takes its place by joining a `pages` list in `places.ts`. Give its first section `data-window` and `page-hero`.

## Comfort

The Comfort button sits on every page and is remembered on the device.

- **Quiet everything:** still, plain, spaced, larger and silent in one press.
- **Movement, Background, Reading, Text size, Sound:** each on its own.
- **Read this page aloud:** the device's own voice, with the current line marked.

The world also follows the device's reduced motion setting. It rests under paper sections, in hidden tabs, and on `/lantern`.
Where 3D is unavailable, the night colours stand in and every word and link still works.
