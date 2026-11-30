# Build and export

## Compiler and IDE

Install Node.js 20 or newer, then run `npm ci`, `npm run typecheck`, and `npm test`. `npm run build` compiles the shared TypeScript compiler and bundles the browser IDE; it also copies the NTH Runtime header into `dist/runtime` for ZIP export.

## Native example

Install CMake 3.20+, Git, and a C++17 compiler. Platform graphics development packages may also be required by raylib. Run:

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
```

The configure step builds the TypeScript compiler. The build generates C++ from `examples/index.html` and `examples/styles.css`, then fetches and links raylib 5.5. This is a normal host build; it is not a cross compiler.

## Exported project

Use the CLI or the browser IDE to create a project ZIP. Extract it and run:

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
```

On Windows, a Visual Studio generator can be selected with CMake; build with `cmake --build build --config Release`. On Linux and macOS, use a C++17 compiler, CMake, and the platform libraries required by raylib. CMake fetches the pinned raylib 5.5 source on the first configure. No NTH Native website files are required after export.

Safari on iPad can edit sources and export a ZIP; it does not compile Windows, Linux, or macOS binaries. WebAssembly export is not available.
