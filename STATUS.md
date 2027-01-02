# STATUS (resume here)

Updated 2027-01-02.

## Move to the shared frame (branch `frame-2.2.0`)
- The viewer now comes from `@haophuc/fusion-anatomy-frame` 2.2.0. Commands: `npm run check`, `npm run release`.
- `npm run release` on 2027-01-02 with the public frame 2.2.0: data, parity 76, offline 47, smoke 190 and gate 3717, no failures.
- `numberedNames` in `package.json` tells the gate why the octants carry numbers.
- A merge into `main` updates the live site, so the owner decides.
- `README.md`, `AGENTS.md` and `THIRD-PARTY.md` describe the new files and commands.

## Done before the move
- README, AGENTS, THIRD-PARTY and `hub/hub-entry.json` written.
- Page, geometry (`machine.js`) and sourced data (`data.js`) for JET with the ITER-like wall.
- JET-specific checks. Shared parity checks unchanged.
- Last runs: data check in release mode, smoke, parity 76 of 76, layout gate in four themes, offline copy. All without failures.
- Screenshots looked at in four themes at 1440x900 and 390x844.
- Transparent hub images in `hub/`, made by the old `hub/render.mjs`. `npx fusion-frame pictures jet` replaces it.
- Independent review done. Its findings are worked in, and every suite passed again on the repacked version.

## Next
- Nothing open in the build. Publishing and the hub entry are for the owner to decide.

## Open questions
- Port number, sizes and allocation. Vessel wall thickness. Supports and tile mounts.
- Turns and currents of the divertor coils, turns of the outer poloidal coils, height of the error field coils.
- Number of outer limiters and of divertor tile modules. The 24 drawn sectors are a drawing choice.
- Injector box size. Position of the ITER-like antenna and outline of the shattered pellet injector.
- Plasma edge, elongation and triangularity of a D-T pulse.
- Sources disagree on the lower hybrid frequency (3.45 or 3.7 GHz) and on the last pulse number (105,842 or 105,929).
