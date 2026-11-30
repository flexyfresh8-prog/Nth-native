# Optional neural assistance

The compiler does not currently train or run a neural network. The parser, cascade, layout pass, diagnostics, and C++ generator are deterministic and remain the source of truth.

A small specialized model could be useful later as an **optional visual correction assistant**. A narrow target would take compiler metadata and paired browser/native approximation images, then rank likely corrections such as a missing declaration, unsupported layout feature, or size mismatch. It should return suggestions and confidence, never silently modify source or generate executable C++.

Training needs licensed, reproducible examples containing HTML/CSS, viewport, reference browser screenshot, native screenshot from the actual runtime, and a verified correction label. Splitting by website/project rather than screenshot prevents leakage between related pages. Evaluation should report held-out top-k suggestion accuracy and human acceptance, with a deterministic no-model fallback. There are no training data, model weights, or performance claims in this repository yet.
