# Compatibility report

The IDE and project export derive their compatibility list from parsed declarations and compiler capability entries. They do not calculate a percentage. A declaration with an unsupported value can still produce a warning even when the property itself is recognized.

| Feature | Status | Current behavior |
|---|---|---|
| Element, class, ID, universal, and attribute selectors | Fully supported | Matching supports attribute operators and right-to-left combinators. Pseudo-element rendering is separate and unsupported. |
| Descendant, child, adjacent sibling, general sibling | Fully supported | Matched against the imported static document tree. |
| `:root`, child position, `:nth-child`, `:empty`, `:not`, `:is`, `:where` | Partially supported | Static DOM matching; selector features such as `:has()` are diagnosed as unsupported. |
| `:hover` | Partially supported | A native mouse hit-test can switch generated fill color. Ancestor states and combined state selectors are skipped with a warning. |
| `:active`, `:focus`, `::before`, `::after` | Unsupported | Parsed and reported; native keyboard/focus state and generated pseudo-content are absent. |
| Specificity, source order, inline styles, `!important` | Fully supported | Applied in the cascade for parsed declarations. |
| CSS custom properties | Partially supported | Inherited values and nested `var()` with fallbacks are resolved; browser invalidation and all edge cases are not modeled. |
| Colors | Partially supported | Hex, a small named-color set, and RGB(A). HSL, color profiles, and advanced color functions fall back with diagnostics. |
| Background gradients | Partially supported | The first recognized stop becomes a solid fill. Gradient direction, interpolation, and other stops are not rendered. |
| CSS background images | Unsupported | Not loaded by the native renderer; an explicit color may be used as a fallback. |
| Borders and radius | Partially supported | Solid rounded rectangle border and one radius value; independent corner radii and non-solid line styles are not faithfully rendered. |
| `px`, `%`, `em`, `rem`, `vw`, `vh`, `vmin`, `vmax`, simple `calc`, `min`, `max`, `clamp` | Partially supported | Resolved during the current compile layout pass; unsupported expressions fall back and should be diagnosed. |
| Block and inline flow | Partially supported | Basic vertical stacking and approximate text widths; no full line box, intrinsic sizing, or browser font metrics. |
| Flexbox | Partially supported | Row/column, gaps, basic alignment, intrinsic child sizing, and `space-between`; wrapping and flex-grow/shrink/basis are not implemented. |
| CSS Grid | Experimental | Fixed tracks and equal fractional columns; track sizing, auto-placement, and grid areas are not implemented. |
| Media queries | Partially supported | Width/height bounds and orientation are resolved at the selected compile viewport. The layout does not re-run responsive breakpoints at native runtime. |
| Raster `<img>` assets | Partially supported | Local PNG/JPEG/BMP/TGA assets are copied and referenced as textures. CSS `object-fit`, responsive sources, and SVG rendering are not implemented. |
| Controls | Unsupported as interactive widgets | Buttons and form controls are static native drawings; text editing, selection, checkbox state, and keyboard navigation are absent. |
| Transitions, keyframes, transforms, shadows, clipping, blur, SVG, custom font shaping | Unsupported | Diagnostics describe ignored or fallback behavior. |
| JavaScript | Unsupported | Imported source is preserved in the project and shown in diagnostics; it is never executed or claimed to transpile. |
| WebAssembly export | Unsupported | No Wasm runtime build is included. |

The compatibility database is not a browser conformance suite. Visual parity numbers and benchmark scores are intentionally not published until reference/native screenshots and native runtime measurements exist.
