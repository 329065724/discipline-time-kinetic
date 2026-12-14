# Discipline · 自律与时间 — kinetic typography remake

A hand-written Remotion reproduction of the motion design beat structure from the
Motion Face clip *"Discipline · 自律与时间"* (720×1280, 30 fps, 983 frames ≈ 32.8 s).

Only the **motion** is reproduced: the scene order, timing, camera feel, easing
curves and blur model were measured from the reference frame by frame. The copy,
fonts and colours are this project's own, so nothing from the original clip is
redistributed here, and the rendered output is silent (the reference carries music).

## Specs

| | |
| --- | --- |
| Canvas | 720 × 1280 (portrait) |
| FPS | 30 |
| Length | 983 frames ≈ 32.8 s |
| Audio | none |
| Font | Inter 400/500/600/700/800 (self-hosted woff2 in `public/fonts`) |

## Run

```bash
npm install
npm run studio        # preview
npm run typecheck
npm run render        # -> out/DisciplineTime.mp4
```

Exact dependency versions are pinned in `package.json` (Remotion 4.0.548); all
`remotion` / `@remotion/*` packages must stay on the same version.

## Scene map

`src/Scenes.tsx` renders one component per beat, each with its own in/out windows
so transitions overlap the way the reference does.

| Beat | Frames | Component | What happens |
| --- | --- | --- | --- |
| S1 | 0–136 | `Hero` | ink line draws up to a marker dot, label sits on the line, big translucent counter below |
| S2 | 88–164 | `Loose` | white wavy line takes over, loose label + percentage fade in, then fly right |
| S3 | 144–256 | `Calendar` | a blurred sheet slides down, a dark card flips through years, then tips away in perspective |
| S4 | 246–380 | `Pills` | three dark cards stack onto one tilted plane while the camera pushes in |
| S5 | 360–540 | `Impact` | a nib-shaped cone drops onto a dark dome, a lit contact dot appears, headline lands |
| S6 | 532–642 | `Steps` | a jagged white climb with plateaus is traced upward between two small labels |
| S7 | 630–714 | `Void` | stage dims to near black, one lit ring above an arch |
| S8 | 700–802 | `Tasks` | a checklist recedes on a perspective plane while the rows keep travelling up it |
| S9 | 752–936 | `Span` | big condensed headline whips out left, then four short phrases swap in place |
| S10 | 922–983 | `Share` | oversized condensed call to action plus a glassy avatar settling on the right |

Timing lives in the components; the visual constants live in `src/theme.ts`
(`BG` palette, canvas size, easing helpers, `track()` monotone cubic sampler).

## Customising

1. **Text** — edit `src/content.ts`. Every string is a prop of the `Copy` object;
   the motion does not depend on any wording. Keep `pills` and `tasks` at three
   and five entries or extend the `spec` array in `Pills` / the row height in `Tasks`.
2. **Palette** — `src/theme.ts` → `BG`. `src/Stage.tsx` reads the same keys for the
   lavender→periwinkle gradient and the travelling light sweep.
3. **Language** — the font gate only loads Inter (Latin). For CJK, add a face to
   `FACES` in `src/fonts.tsx`, drop the woff2 into `public/fonts/`, and append the
   family to `txt()` in `src/Scenes.tsx`.
4. **Length** — `FRAMES` in `src/theme.ts` plus the beat windows in `SceneLayer`.

## Layout

```
src/
  theme.ts      canvas constants, palette, easing + monotone-cubic helpers
  content.ts    all copy, separated from motion
  fonts.tsx     FontGate (delayRender until Inter is ready)
  Stage.tsx     shared background gradient, light sweep, dim beat
  camera.tsx    per-beat drift table + the wrapper that applies it
  Scenes.tsx    the ten beats
  Main.tsx      composes Stage + SceneLayer for one frame
  Root.tsx      <Composition id="DisciplineTime">
  index.ts      registerRoot
public/fonts/   Inter woff2 + upstream license
```

Deterministic by construction: everything derives from `useCurrentFrame()` — no
CSS animation, no wall-clock time, no unseeded randomness — so a re-render is
byte-stable and single frames can be pulled with `npm run still`.

## Notes on the reference

`_ref/` (git-ignored) holds the downloaded reference clip and the analysis frames
used for measurement. It is analysis material only and is never shipped, committed
or bundled into the output.

## License

MIT for the code in this repository. Inter is SIL Open Font License 1.1
(`public/fonts/LICENSE-Inter.txt`). The originating Motion Face clip and its music
are not included and remain the rights holder's.
