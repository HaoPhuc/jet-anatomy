# JET anatomy

An interactive 3D study model of JET, the Joint European Torus at Culham, United Kingdom.

The viewer is the shared package [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), pinned in `package.json`. This repository holds what makes JET itself.

```sh
npm install
npm run build
```

The build writes the site to `dist/`. Open `dist/index.html` in a browser with WebGL, or `dist/JET.html`, the same viewer in one portable file.

**Reference only.** Positions come from published papers and figures. Shapes that are not public are drawn as schematic and say so on their sheets. Do not use this model for engineering, installation or operation.

## What is drawn

One state of the machine: JET with the **ITER-like wall**, as used in the deuterium-tritium campaigns of 2021 and 2023. The main chamber is mostly beryllium and the divertor is tungsten or tungsten coated. A value from another period says which period it belongs to.

The model has 17 parts: plasma, divertor, beryllium limiters, upper dump plates, inner wall cladding, 32 D-shaped toroidal coils, iron core with eight limbs, primary coil, outer poloidal coils, divertor coils, error field coils, vacuum vessel in eight octants, ports, mechanical structure, neutral beam injectors, ion cyclotron antennas and the lower hybrid launcher.

## Look around

Start with the assembled machine. **Cutaway** opens octants 5 to 7. **Explode** separates the systems. **Take the divertor apart** opens one of 24 drawn sectors down to the tungsten lamellae of tile 5. **Run guide** follows a pulse, then gives the machine's history and its D-T records with sources. **Lawson** plots two JET shots with this wall, one older JET shot and three other machines. **Install** lists the drawn joints with counts from the model, and prints them or saves them as CSV. It is a reference and not a work instruction. Unknown values read "Awaiting owner data". **Documentation** downloads the tagged study reference as HTML. The cube menu changes between Colour, Greyscale, Blueprint and Hologram.

| Action | Mouse, touch or keyboard |
| --- | --- |
| Orbit | Drag, or focus the canvas and press the arrow keys |
| Pan | Right-drag, Shift-drag, or Shift with arrows |
| Zoom | Wheel, pinch, or + and − |
| Frame | Home icon or 0 |
| Find and inspect | / to search. Then I, double-click, or the arrow in the list |
| Hide the vacuum vessel | H, or the eye beside Cutaway |
| Plasma | P in Cutaway |
| Explode and spread | E, then [ or ] |
| Step through pieces | Comma and period |
| Take apart | T |
| Ghost other parts | G |
| Sheets while inspecting | Click a sub-part to open its sheet. S shows or hides all sheets, L tidies them, Z zooms to a sub-part |
| Voice, hand control | V, X |
| Step back | Esc. Backspace returns to the previous inspection |
| Panel width | Drag the divider, or focus it and press Left or Right |
| Share | Copy link. The link keeps the part, step, theme and camera |
| Phone | Scroll down for the record. **Diagram** returns to the view |

In a link, `cut=1` opens the cutaway. Without it the machine is closed.

Hand input loads MediaPipe on demand and uses the camera locally. Voice uses the browser speech service, which may send audio off the device. Both need explicit activation.

## Evidence

Every value on the page carries a tag. The full list with links is under **Sources**.

| Tag | Meaning |
| --- | --- |
| Published · S1 to S25 | Read in that source. A value read off a figure says so |
| Derived | Worked out from tagged values, with the arithmetic shown |
| Assumed | Describes this drawing, not the machine |
| Awaiting owner data | No public value was found, so none is given |

Where two sources disagree, both are listed and nothing is averaged. Five older papers were read only as abstracts. Their entries say so.

- **From figures:** first wall outline, vessel skins, divertor and poloidal coil positions, iron core outline and toroidal coil shape.
- **Plasma:** a simplified shape inside the drawn wall, not a reconstructed equilibrium.
- **Schematic:** ports with their covers, bolts and gaskets, vessel wall build-up, mounts and feet, coil supports, limiter beams, antenna interior, injector boxes and the lower hybrid launcher.
- Octant 1 is drawn on the +X axis and octants increase counterclockwise. The drawing does not give a compass direction.

## Open data gaps

- Port schedule: number, sizes and which system uses which port
- Vessel wall thickness, and the shape of supports and tile mounts
- Turns and currents of the divertor coils, and turns of the outer poloidal coils
- Height of the error field coils
- Number of outer limiters
- Number of divertor tile modules. The 24 sectors are a drawing choice
- Size of the injector boxes
- Position of the ITER-like antenna, and the outline of the shattered pellet injector at octant 1
- Plasma edge, elongation and triangularity for a D-T pulse
- Lower hybrid system. Sources give 3.45 and 3.7 GHz, and 6 and 7.3 MW
- Neutral beam power. Sources give 33 and 34 MW
- Number of the last pulse. Sources give 105,842 and 105,929
- Fasteners, seals, torques and any installation sequence

## Files

| File | Holds |
| --- | --- |
| `data.js` | Parts, values with their tags, sources, joints, run guide, history and the Lawson points |
| `machine.js` | The geometry, from one table of sizes `D` |
| `config.js` | Scale, opening view, material key, overview drawing and the plasma glow |
| `machine.css`, `checks/machine.js` | Styles and tests only JET needs |
| `page/` | Title, icon and header mark |
| `hub/` | Entry and pictures for the hub |

## Checks

You need Node 22 or newer and Chrome, Edge or Chromium. On Windows, set the environment variable `CHECK_FLAGS` to `--use-angle=d3d11` to use the graphics card, which is much faster.

```sh
npm run check
npm run release
```

`check` covers the data, the shared features, the offline copy and the smoke tests with `checks/machine.js`. `release` adds the layout gate in the four themes and rejects draft values. Screenshots are written to `out/`.

The pictures in `hub/` were made before the move to the package. `npx fusion-frame pictures jet` makes new ones (it needs Python with Pillow), and names the sector picture `jet-detail.webp` where `hub/hub-entry.json` still says `jet-divertor.webp`.

## Publish

`vercel.json` installs the pinned package, runs `npm run build` and serves `dist/`. Any static host can serve that folder, also under a subfolder. Hand input needs HTTPS.

## Credits

Three.js (MIT) and the Archivo and Red Hat Mono fonts (OFL) come with the frame package. See [THIRD-PARTY.md](THIRD-PARTY.md). No photograph, drawing or CAD file from any source is included. This project is independent of UKAEA and EUROfusion.

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- [EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy)
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- [GDT](https://github.com/HaoPhuc/gdt-anatomy)
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- **[JET](https://github.com/HaoPhuc/jet-anatomy) (this repository)**
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- [MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy)
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- [SPARC](https://github.com/HaoPhuc/sparc-anatomy)
- [SSPX](https://github.com/HaoPhuc/sspx-anatomy)
- [STEP](https://github.com/HaoPhuc/step-anatomy)
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- [ZETA](https://github.com/HaoPhuc/zeta-anatomy)

<!-- fusion-anatomy-machines:end -->
