# Dishant Pawar — Interactive Digital Portfolio

An editorial, 3D-enhanced personal portfolio built for **Dishant H Pawar** (B.Tech AIML, RCPIT Shirpur).

## Tech Stack
- **React 18 + TypeScript + Vite**
- **Tailwind CSS v4**
- **Three.js + React Three Fiber + Drei** (3D sculptural scene & particle atmosphere with mobile/reduced-motion fallbacks)
- **Framer Motion + GSAP** (choreographed Explore transition, scroll-linked animations, magnetic controls)
- **Lucide React**

## Updating Your Portrait, Projects, or Certifications
1. **Portrait Photo**: Place your portrait image in `src/assets/` named `dishant-portrait.jpg` (or `.png` / `.jpeg` / `.webp`). The `PortraitFrame` component automatically detects and bundles it while keeping all 3D tilt and Explore zoom animations intact.
2. **Project Links & Certifications**:
   - Add `githubUrl` and/or `liveUrl` to any project in `PROJECTS` inside `src/data/portfolio.ts`.
   - Add, edit, or remove certificates in `CERTIFICATIONS` inside `src/data/certifications.ts` (certificate images live in `src/assets/certificates/`).

## Development & Build
```bash
pnpm install
pnpm dev
pnpm build
```
