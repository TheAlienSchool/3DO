# Three Days Off

A three-day practice of rest for mind, body and spirit, from The Alien School. The next global pause is in 2028, on a date
to be announced.

## See it on your computer

```bash
npm install
```

```bash
npx next dev -p 3456
```

Open http://localhost:3456. Press Ctrl + C in the terminal to stop.

## Put it online

```bash
npm run bluehost
```

Then follow [docs/BLUEHOST_GUIDE.md](docs/BLUEHOST_GUIDE.md).

## Where things are

| Folder or file | What it holds |
|---|---|
| `src/app` | One folder per page |
| `src/components`, `src/lib` | Shared pieces |
| `src/world` | The lantern world behind every page: land, lantern, places, light and sound |
| `src/lib/event.ts` | The event date. Change it once, here |
| `public` | Films, images and server settings, copied to the site as they are |
| `scripts` | The Bluehost packing step |
| [docs/LANTERN_WORLD.md](docs/LANTERN_WORLD.md) | How the 3D experience, the Map and Comfort work, and how to change them |
| [docs/CLAIMS.md](docs/CLAIMS.md) | What was checked, what changed, and how to add a claim |
| [docs/BREATHING_ROOM.md](docs/BREATHING_ROOM.md) | The live room and the Supabase key |
| [docs/PLEDGE_DATABASE.md](docs/PLEDGE_DATABASE.md) | Storing pledges safely, when you are ready |
| [docs/plans](docs/plans) | The 2027 to 2028 plan and earlier plans |
| [docs/research](docs/research) | Notes and sources behind the plan |

Built with Next.js, three.js, Tailwind CSS and Supabase Realtime.

## Credits

Three Days Off is created by Kamau Zuberi Akabueze, from The Alien School for Creative Thinking.

**Quiet Warrior Productions** is the design agency for the digital campus extensions of The Alien School. Its design team
here is agentic: these are AI collaborators, each with a role.

| Agent | Role |
|---|---|
| Jennings Nakamura | Creative direction and strategic vision |
| Elle Rosewood | Creative direction and experience design |
| Maya Chen | Visual design |
| David Santos | UX architecture |
| Alex Rodriguez | Frontend development |

## License

See [LICENSE](LICENSE).
