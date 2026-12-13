# LINKSTATE — Connected Hardware Connectivity Prototype

Interactive frontend-only technical demonstration showcasing bidirectional BLE 5.0 communication between a simulated Seeed Studio XIAO ESP32-C3, a native Swift iOS application, and a remote backend — including iOS background, suspended, locked-screen, and force-quit lifecycle states.

## Tech Stack
- React + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- React Router
- Lucide React

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```

## Netlify Deployment
Configured via `netlify.toml` (`npm run build` -> `dist/`, with SPA fallback redirect `/* -> /index.html`).

> **Note:** All hardware, BLE 5.0, APNs, and iOS lifecycle behaviors in this demonstration are simulated locally in the browser.
