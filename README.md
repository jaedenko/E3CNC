# E3CNC

A single-file, browser-based CAM tool for turning SVG/DXF plate designs into Marlin-compatible
G-code for a stock Ender 3 converted to a CNC router/engraver (Dremel-based rotary tool spindle).

BIT I USE: End Mill Engraving Milling Cutter 3mm 1/8"Shank

## CAD
Viewable model: https://a360.co/4gewT91

Downloadable CAD: [`E3CNC_V1.step`](https://github.com/jaedenko/E3CNC/raw/main/E3CNC_V1.step) (STEP, opens in Fusion 360, FreeCAD, Onshape, etc.)

## Firmware
`firmware.bin` is the Marlin build currently flashed to the machine (heat-reading
checks disabled, since there's no hotend/bed to report temperatures).

## Usage
Release site: the repo root serves `index.html` (release page); the tool lives at `/cam`.

Open `e3-cnc.html` directly in a browser (Chrome/Edge recommended for the native Save-As dialog;
works in Firefox/Safari with a fallback download). No build step, no install — everything runs
client-side in the page.

## Features
- SVG and DXF import (LWPOLYLINE, legacy POLYLINE/VERTEX with bulge arcs, LINE, CIRCLE, ARC, ELLIPSE)
- Bit-radius compensated toolpaths (outline / pocket / on-line) via polygon offsetting
- Drag-to-position design on a to-scale bed matching your machine's bed size
- Configurable machine home offset (persisted in-browser) for machines whose G28 home
  doesn't land on the bed's usable corner
- Material presets (wood, plastics, MDF, thin aluminum) with matching Dremel 3000 dial guidance
- Adjustable cut depth independent of material thickness (for shallow pockets/engraving)
- Per-shape "start at" depth: a cut-out can begin on the floor of a pocket cleared earlier in the same job, so it doesn't spend passes cutting air (shapes that start deeper run after the ones above them)
- SVG hints: `data-cut` (`outline`/`pocket`/`clear`/`online`), `data-depth` and `data-from` on a shape preset its cut type and depths on import. Example: [`gremlin-tray.svg`](gremlin-tray.svg) (12 mm stock; two stepped pocket clear-outs, the cat face cut through the floor, outline last)
- Automatic holding tabs on through-cuts, visualized on the preview
- Standalone framing/bounds-check file export (laser-cutter style)
- Open DXF entities (separate LINEs/ARCs) are chained into closed loops, so an outline drawn that way cuts as an outline
- Click shapes in the preview (or ✕ in the list) and press Delete to remove them from the design
- Named presets for material/depth/feed/tab settings (saved in-browser)
- Two Z-referencing modes: manual touch-off, or a spoilboard-calibrated endstop workflow

## Safety
This is a hobbyist tool for a converted 3D printer, not a commercial CNC controller. Always dry-run
new jobs, verify toolpaths before cutting, and never home Z with the bit over material when using
the spoilboard-calibrated Z mode — home before placing stock, or home over open spoilboard.

## Disclaimer
E3-CNC is a hobby project. The CAD, firmware and software are shared as is, with no warranty of
any kind, for information and personal use.

CNC machines can cause injury and damage property. You build, flash and run anything in this
repository at your own risk. The author is not liable for any injury, damage or loss that results
from using these files, including cut or ruined material, a damaged machine or a bricked control board.

The G-code the tool generates has not been verified for your machine. Check every toolpath yourself
and dry-run it with the bit clear of your material before you cut. Confirm the firmware matches your
board before you flash it, and wear eye and ear protection.

E3-CNC is an independent project and is not affiliated with or endorsed by Creality, Dremel,
Autodesk, Marlin or Instagram. Product names are trademarks of their owners.

Copyright (c) 2026 James Japhet, Big Guy Enterprises. Released under the [MIT License](LICENSE).
