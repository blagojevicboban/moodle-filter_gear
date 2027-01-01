# Changelog

## [1.2.0] - 2027-01-01

### Added
- Optional Lab Tutor: with the plugin `local_labtutor` installed and switched on, a tutor character beside an exercise gives three levels of hints, never the solution. Without that plugin nothing changes.

## [1.1.1] - 2026-12-30
- Fixed: when more models are on the screen than the maximum of active viewers, they no longer keep replacing each other; the oldest one shows the Load 3D model button instead.
- Changed: requires `mod_gear` 5.2.1.

## [1.1.0] - 2026-12-30
- Added: support for saved initial camera angles via `data-camera="px,py,pz,tx,ty,tz"` (requires `mod_gear` 5.2.0).

## [1.0.0] - 2026-12-30
- Added: WebGL viewer pool that recycles off-screen contexts on pages with many embedded 3D models.
- Added: compact viewer mini-toolbar (Play/Pause animation, clip switcher, auto-rotate toggle, reset view, fullscreen).
- Added: site administration settings (default height, default background colour, maximum active viewers, click-to-load mode, wheel-zoom gating to prevent scroll hijacking) and per-embed `data-bg` / `data-clicktoload` attributes.
- Added: keyboard controls and WebGL context-lost recovery via `mod_gear` 5.1.0.
- Added: unit tests for settings validation and privacy provider.
- Changed: maturity raised to stable (`MATURITY_STABLE`).

## [0.2.0] - 2026-12-30
- Fixed: singleton initialisation guard so multiple filter calls on the same page do not attach duplicate observers.
- Fixed: debounced MutationObserver that ignores non-element DOM changes.
- Fixed: loading status stays visible until the 3D model finishes mounting, and aria-label has no trailing space when data-title is empty.
- Changed: maturity raised from alpha to beta.

## [0.1.0] - 2026-12-13

### Added
- First release.
