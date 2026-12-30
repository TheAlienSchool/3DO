# The Breathing Room

How the homepage, the Lantern and the lantern world breathe together.

## Get the key

1. Open the [Supabase dashboard](https://supabase.com/dashboard) and choose the Three Days Off project.
2. Go to **Settings → API Keys** and copy the **publishable** key (`sb_publishable_...`).
3. In the 3DO folder, copy `.env.example` to `.env.local` and paste the key in.

Never use a key that starts with `sb_secret_`, or one labelled `service_role`. Older `anon` keys still work, but Supabase
says it is retiring them in early 2027.

**Check it:** run `npx next dev -p 3456`, open http://localhost:3456/lantern and light the Lantern. "No one is breathing
here right now" means it is connected. The key is read while building, so build again after changing it.

## How it works

- There are no tables. Supabase Realtime Presence shows who is here, and forgets them when they leave.
- **Present** means the homepage is open. **Breathing** means someone is taking three breaths. Only breathing lights a
  Lantern, or two Lanterns in empty rooms would light each other forever.
- Only the homepage and `/lantern` connect. Other pages show the lantern world without joining the room.
- Every breath follows one clock: 4 seconds in, 6 seconds out.
- Free Supabase projects pause when idle. While paused, Lanterns stay embers and the homepage says the room is resting.

| File | What it does |
|---|---|
| `src/lib/breath.ts` | The shared clock |
| `src/lib/breathingRoom.ts` | Who is here, and who is breathing |
| `src/lib/lanternWorld.ts` | Draws the landscape, once, for every window |
| `src/components/LanternWindow.tsx` | An opening in the page. Give it a `shape` and a `place` |
| `src/components/LanternBackdrop.tsx` | The light behind the page |
| `src/components/BreathingNetwork.tsx` | The homepage window, where each lantern is a person |
| `src/components/Lantern.tsx` | The Lantern itself |
