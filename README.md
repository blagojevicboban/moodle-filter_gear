# filter_gear

**Website:** [GEAR on CodeLab Edu](https://codelabedu.com/3d-ar-vr-learning-moodle) · [playground](https://codelabedu.com/gear-models) · [free question packs](https://codelabedu.com/packs)

Show a GEAR 3D model in any Moodle text (page, book, lesson, label, forum, question text) with a small viewer: orbit
with mouse or touch, zoom, optional animation and auto rotation. No activity is needed.

Requires **mod_gear 4.5.0** or later (the viewer is its `mod_gear/embed` module, which shares one Three.js build).

## Markup

```html
<div class="gear-embed" data-gear="library:mechanical_gearbox.glb" data-clip="Run" data-autorotate="1" data-height="360"></div>
```

- `data-gear`: `library:<file>` for a model that ships with mod_gear, or a `.glb`/`.gltf` URL on this site (for example a
  file of the course).
- `data-clip`: animation clip to play (optional), `data-autorotate`: `1` to rotate, `data-height`: height in pixels
  (200 to 800, default 360), `data-title`: accessible name (optional).

The tiny_gear plugin writes this markup from a dialog. Enable the filter in Site administration > Plugins > Filters.
