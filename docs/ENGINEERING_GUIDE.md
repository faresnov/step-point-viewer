# STEP Point Viewer: engineering guide

## 1. Start the viewer

Serve the repository locally: `python -m http.server 8000` then visit http://localhost:8000. No network requests for selected files. Select the built-in example or open an authorized STEP Part 21 text file. The viewer lists explicit Cartesian points, bounds and source entity IDs.

Use the yaw/pitch sliders or drag the canvas to orbit. Select points A and B to compute straight-line coordinate distance. Download the parsed point list as CSV. Verify the fictional example with the first (#1 = 0,0,0) and second (#2 = 40,0,0) entities: distance should be 40 file coordinate units.

## 2. Geometry scope

This is a point-inspection tool, not an Open CASCADE or other CAD B-rep kernel. No face/edge tessellation, unit conversion, coordinate placement or assembly transformation is implemented. Cartesian points may be construction/control points rather than solid surface points. Axis extents and distances are in raw file coordinate units, not certified part dimensions. Unsupported entities and 2D points are ignored. Files above 25 MB are refused by the browser.

## 3. Test the parser

```sh
node --test
node --check viewer.mjs
```

Open examples/demo.stp to inspect the synthetic nine-point fixture. If no points are found, the file might use unsupported encodings or entities. Use a proper CAD kernel for engineering dimensions and verify units independently.

## Privacy and contributions

Use invented examples in issues and pull requests. Do not upload personal, employer, or research records. See CONTRIBUTING.md and LICENSE.
