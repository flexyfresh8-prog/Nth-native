# NTH Native V2

NTH Native is a local HTML/CSS-to-C++ compiler with a browser IDE. The compiler parses source files into a document tree and typed render IR, resolves a CSS subset, runs a basic block/flex/grid layout pass, and emits a C++17 application using NTH Runtime and raylib 5.5. Exported applications do not embed a browser.

This is an early, working compiler release, not a browser-equivalent renderer. The in-browser canvas is explicitly an approximation of generated draw instructions; it is not evidence that a native executable has rendered correctly. Consult [the compatibility notes](docs/compatibility.md) and the generated report before relying on a conversion.

## Try the browser IDE

Open [the GitHub Pages build](https://flexyfresh8-prog.github.io/Nth-native/) in Safari on iPad or a desktop browser. It runs the compiler locally. Source previews run in an iframe sandbox with scripts and remote requests blocked. Projects can be saved in IndexedDB, imported from ZIP, and exported as a ZIP containing C++, NTH Runtime, CMake files, reports, and referenced local images.

## Compile from the command line

Requirements: Node.js 20+, npm, and a C++17 toolchain for native builds.

```sh
npm ci
npm test
npm run compile -- examples/index.html --css examples/styles.css --out /tmp/main.cpp
npm run compile -- examples/index.html --css examples/styles.css --project /tmp/nth-native-project
```

The project export includes `main.cpp`, `runtime/nth_runtime.hpp`, `CMakeLists.txt`, a README, diagnostics, compatibility information, and used raster image assets. CMake fetches raylib 5.5 once, so the initial native build needs Git and network access.

## Build the example application

```sh
npm ci
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
```

The browser compiler does not produce desktop executables. Use a C++/CMake toolchain installed for the destination OS. WebAssembly output is not implemented.

## Development

```sh
npm run typecheck
npm test
npm run stage:site
```

`npm test` builds the TypeScript compiler and browser bundle, then exercises lexing, parsing, selectors, cascade, layout, C++ syntax, CLI project export, ZIP import, and ZIP path safety. The C++ test checks syntax against an API stub; it does not replace a native build or visual runtime test. No benchmark results or visual-parity percentages are published yet.

See [architecture](docs/architecture.md), [compatibility](docs/compatibility.md), [the development checklist](DEVELOPMENT.md), and [the neural-assistance note](docs/neural-assistance.md).
