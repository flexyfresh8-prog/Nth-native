# NTH Runtime

`nth_runtime.hpp` is a small C++17 adapter around raylib 5.5. It owns a resizable window lifecycle and wraps rounded rectangles, solid borders, basic default-font text, raster texture loading, and mouse hit-testing. Raylib provides the GPU-backed drawing backend.

The runtime currently redraws the generated instruction list each frame. It does not yet provide a retained widget tree, dirty-region redraw, SVG support, text shaping, nested clipping, layer compositing, blur, or full keyboard/touch interaction. Those limitations are surfaced in compatibility reports and the development checklist.
