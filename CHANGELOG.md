# Changelog

## [0.2.0] - 2026-12-30
- Fixed: singleton initialisation guard so multiple filter calls on the same page do not attach duplicate observers.
- Fixed: debounced MutationObserver that ignores non-element DOM changes.
- Fixed: loading status stays visible until the 3D model finishes mounting, and aria-label has no trailing space when data-title is empty.
- Changed: maturity raised from alpha to beta.

## [0.1.0] - 2026-12-13

### Added
- First release.
