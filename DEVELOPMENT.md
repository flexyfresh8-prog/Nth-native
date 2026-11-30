# Development checklist

This checklist records what the repository actually implements. “Partial” means a limited subset exists; it does not mean browser-equivalent behavior.

## Phase 1 — audit and architecture

- [x] Replace the seven-file regex prototype with separable TypeScript compiler, runtime, browser IDE, tests, examples, and docs.
- [x] Share one compiler implementation between the CLI and browser bundle.
- [x] Document stages and limitations.

## Phase 2 — parsing, cascade, and IR

- [x] CSS tokenizer with source locations, comments, strings, dimensions, and error recovery.
- [x] HTML tree construction, entities, parent pointers, malformed close-tag diagnostics, and input caps.
- [x] Selector groups, class/ID/tag/universal/attribute matching, common combinators, static pseudo subset, and specificity.
- [x] Source-order cascade, inline rules, `!important`, custom variables, common box shorthand expansion.
- [x] Typed render tree separate from source nodes.
- [ ] Full HTML5 tree builder, full CSS grammar, complete pseudo-class semantics, and standards-complete cascade.

## Phase 3 — native runtime and layout

- [x] Raylib-backed C++17 NTH Runtime wrapper and CMake dependency pin.
- [x] Basic block/inline, flex row/column, experimental grid, and basic positioning.
- [x] Rounded fills, solid borders, basic text, local raster textures, and mouse hit-test for hover fill.
- [ ] Retained native tree with dirty-state tracking, full clipping/layers, text shaping, SVG, blur, high-DPI polish, and interactive controls.
- [ ] Native visual regression against reference screenshots.

## Phase 4 — C++ and project export

- [x] CLI `--out` and `--project` output.
- [x] Browser ZIP export includes C++, CMake, runtime header, reports, and project assets.
- [x] ZIP path traversal and archive resource checks.
- [ ] Cross-compile toolchains and WebAssembly runtime export.

## Phase 5 — advanced CSS, animation, and interaction

- [x] Common length units, simple arithmetic `calc()`, `min()`, `max()`, `clamp()`, gradients as diagnosed solid fallback, media query compile viewport, hover fill.
- [ ] Full flex wrapping, dynamic responsive relayout, CSS transition/keyframe scheduler, transforms, keyboard focus, and native widget behavior.

## Phase 6 — iPad-compatible browser IDE

- [x] Responsive dark workspace, project list, HTML/CSS/JS editors, highlighting, autocomplete, search/replace, native text undo/redo, resize controls, file/ZIP import, IndexedDB save, diagnostics, IR/layout inspector, C++ viewer, local ZIP export.
- [x] Sandboxed browser reference and separately labeled native instruction approximation.
- [ ] Browser automation and real iPad Safari interaction testing.

## Phase 7 — comparison and optimization

- [x] Side-by-side/overlay controls, opacity slider, bounding boxes, element/style inspection.
- [ ] Pixel difference against the actual native runtime, incremental recompilation, draw-call batching, texture atlases, and benchmark-based optimization.

## Phase 8 — verification and deployment

- [x] Automated compiler, C++ syntax, CLI export, and ZIP security tests.
- [x] CI and GitHub Pages workflows.
- [ ] Full native CMake build and UI smoke test on a clean machine; deployment URL verification after Pages is enabled.
- [ ] Benchmarks and visual regression corpus with published measured results.
