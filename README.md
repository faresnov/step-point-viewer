# STEP Point Viewer

A lightweight, independent browser tool for inspecting explicit 3D Cartesian points in ASCII STEP Part 21 text. Drag to orbit, choose a local file, and review point count and axis-aligned coordinate bounds. The input never leaves the browser.

## Run

Serve this folder with any local static server (e.g. `python -m http.server 8000`), then open `http://localhost:8000`. Load the built-in fictional point set or choose your own authorized ASCII STEP file. Run `node --test` for parser tests.

## Scope

This is a point-inspection prototype, not a CAD kernel: it does not tessellate surfaces, resolve placements/assembly transforms, infer units, or certify geometric measurements. Coordinates may include construction/control points; bounds refer only to parsed points in file units, not solid dimensions. Only three-coordinate CARTESIAN_POINT entities are supported. The included file is a synthetic point-entity fixture, not a complete solid model. This is newly implemented, not the earlier Windows STEP viewer archive.

Made by [Fares Al-Shubeilat](https://faresnov.com). Original code, MIT license.
