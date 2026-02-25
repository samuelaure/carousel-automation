# Carrousel Automation

## Description
A highly stable, fast, and generic headless carousel generator designed specifically for seamless integration into `flownaŭ`. It generates image sequences (carousels) based on an injected JSON schema, utilizing React components as templates.

## Architecture
- **Modularity:** Standalone Node ESM, zero internal assumptions about the host environment.
- **Data-Driven:** Templates are driven entirely by external JSON inputs.
- **Design System:** Zero hardcoded design properties; colors, fonts, and assets flow from the `BrandTheme` object.

## Technology Stack
- **Engine:** Node >=20.0.0 (ESM)
- **Renderer:** TypeScript v5.x + Remotion v4.0.419
- **Core Virtual DOM:** React 19.x.x
- **Styling:** Tailwind CSS v3.4.17
- **Validation:** Zod v4.3.x

## Quick Start
1. Run `npm install`
2. Run `npm start` to open the local Remotion Studio for instant, live-reloading previews based on the JSON payload.
