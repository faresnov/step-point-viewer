# STEP Point Viewer

**Inspect STEP Cartesian points in a browser, offline.** [Try the live point viewer](https://faresnov.com/open-source/step-viewer). Limited to explicit Cartesian points, not complete CAD geometry.

[![Automated release](https://github.com/faresnov/step-point-viewer/actions/workflows/release.yml/badge.svg)](https://github.com/faresnov/step-point-viewer/actions/workflows/release.yml) [![Releases](https://img.shields.io/github/v/release/faresnov/step-point-viewer?include_prereleases)](https://github.com/faresnov/step-point-viewer/releases)

## Start here

[Product overview and worked example](https://faresnov.com/software/step-point-viewer) · [Versioned release v0.2.0](https://github.com/faresnov/step-point-viewer/releases/tag/v0.2.0) · [Technical guide](docs/ENGINEERING_GUIDE.md) · [Open point viewer](https://faresnov.com/open-source/step-viewer)

**Documented fictional example:** Fictional fixture points: **9** · Distance #1 to #2: **40** · Parsed-coordinate export: **CSV**.

The distance is 40 raw coordinate units from (0,0,0) to (40,0,0). The viewer does not infer engineering units, placements or solid dimensions.

A lightweight, independent browser tool for inspecting explicit 3D Cartesian points in ASCII STEP Part 21 text. Drag to orbit, choose a local file, and review point count and axis-aligned coordinate bounds. The input never leaves the browser.

## Run

Serve this folder with any local static server (e.g. `python -m http.server 8000`), then open `http://localhost:8000`. Load the built-in fictional point set or choose your own authorized ASCII STEP file. Run `node --test` for parser tests.

## Scope

This is a point-inspection prototype, not a CAD kernel: it does not tessellate surfaces, resolve placements/assembly transforms, infer units, or certify geometric measurements. Coordinates may include construction/control points; bounds refer only to parsed points in file units, not solid dimensions. Only three-coordinate CARTESIAN_POINT entities are supported. The included file is a synthetic point-entity fixture, not a complete solid model. This is newly implemented, not the earlier Windows STEP viewer archive.

Made by [Fares Al-Shubeilat](https://faresnov.com). Original code, MIT license.

## v0.2.0 release

A browser-based point-inspection tool with adjustable orbit and coordinate export.

- [Source releases](https://github.com/faresnov/step-point-viewer/releases)
- [Engineering tutorial & reference](docs/ENGINEERING_GUIDE.md)
- [Changelog](CHANGELOG.md)
- [Contribution guide](CONTRIBUTING.md)

## Explore related projects

- [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) — Local-first manufacturing analytics
- [Torque & Angle Analytics](https://github.com/faresnov/torque-angle-analytics) — Measurement data analysis

[All ten software projects and worked examples](https://faresnov.com/engineering#catalog) · [Report an issue](https://github.com/faresnov/step-point-viewer/issues) · [Contribution guide](CONTRIBUTING.md). Please use only fictional reproductions when filing issues.

## Faresnov Engineering ecosystem

Part of [Faresnov Engineering](https://faresnov.com/engineering). This viewer supports geometric exploration, while [Shopfloor Insights](https://github.com/faresnov/shopfloor-insights) handles manufacturing analytics. Neither is a certified acceptance or release tool. See the [software hub](https://faresnov.com/engineering) for related tools and documentation.

## Cite this software

Al-Shubeilat, F. (2026). *STEP Point Viewer* (v0.2.0) [Computer software]. [Versioned source release](https://github.com/faresnov/step-point-viewer/releases/tag/v0.2.0). Use [CITATION.cff](CITATION.cff) and [ORCID 0009-0005-3147-0691](https://orcid.org/0009-0005-3147-0691) to identify the author and exact version. No DOI is asserted for this release.
