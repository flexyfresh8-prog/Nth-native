# Build
Install Python 3, CMake, Git and a C++ compiler. From the repository root:

    python -m unittest
    python compiler.py example.css -o generated.cpp
    cmake -S . -B build
    cmake --build build --config Release

CMake fetches raylib 5.5 and generates the C++ source automatically.
Use -DNTH_CSS=/absolute/path/to/style.css to select another stylesheet.
On Windows with Visual Studio, run build/Release/nth-native.exe.

## Scope
This prototype creates one vertically stacked rectangle per class selector, using its class name as the label. It supports pixel dimensions, solid colors, uniform radius and hover background. It does not import HTML, implement browser layout, animations, text shaping or full CSS cascade. Unsupported declarations are rejected. Python is needed at build time, not at runtime.
