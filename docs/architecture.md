# Compiler architecture

The CLI and browser IDE call the same TypeScript `compileProject` pipeline. The browser build bundles that compiler instead of maintaining a second conversion implementation.

```mermaid
flowchart TD
    A[HTML and CSS files] --> B[HTML tree and CSS token stream]
    B --> C[Selector and declaration AST]
    C --> D[Cascade and computed styles]
    D --> E[Typed render tree]
    E --> F[Block, flex, and grid layout]
    F --> G[Native draw instructions]
    G --> H[C++17 plus NTH Runtime project]
```

## Stages

1. **Ingestion and safety:** HTML, CSS, JavaScript source, and local files are limited by size and count. ZIP paths are checked before extraction; symlinks and encrypted entries are rejected. Browser previews remove scripts and event attributes, use a sandboxed iframe, and apply a restrictive content policy.
2. **Lexing and parsing:** CSS uses a source-located tokenizer and a brace/function-aware rule parser. HTML is read by a state machine that constructs parented element and text nodes. Malformed input recovers where possible and produces diagnostics.
3. **Selectors and cascade:** selector groups, combinators, attributes, a static pseudo-class subset, specificity, source order, inline declarations, `!important`, common box shorthands, custom properties, and compile-time media queries are processed.
4. **Intermediate representation:** rendering nodes contain stable IDs, parent-child ordering, typed boxes, static computed values, retained interaction maps, and visibility state. Source nodes remain separate from render nodes.
5. **Layout:** the current layout pass computes simple block/inline flow, row/column flex placement, fixed/fractional grid columns, basic absolute/relative/fixed positioning, margins, padding, and common length units. It uses approximated text metrics; this is not a complete CSS formatting context.
6. **Code generation and packaging:** C++17 uses NTH Runtime wrappers over raylib 5.5. Export includes CMake, runtime header, used local raster images, diagnostics, compatibility details, and build notes.

## Runtime and preview boundary

Raylib provides GPU-backed primitive drawing and texture upload. NTH Runtime currently wraps window lifecycle, mouse position, rounded rectangles, borders, basic default-font text, and raster textures. It is not a retained compositing engine yet. The native loop redraws generated instructions each frame. Resize scales the compiled reference layout; media queries are evaluated at the selected compile viewport.

The source preview is the browser's rendering of sanitized HTML/CSS. The adjacent canvas visualizes a subset of the IR and is named **Native approximation** in the IDE. It is not the generated C++ running inside a native runtime and must not be treated as a parity measurement.

## Extension points

The boundaries are `compiler/lexer`, `compiler/parser`, `compiler/selectors`, `compiler/cascade`, `compiler/ir`, `compiler/layout`, and `compiler/codegen`. Runtime adapters live in `runtime/`; browser import/export and IDE behavior live in `web/`. Add tests for a feature before listing it as supported in the compatibility report.
