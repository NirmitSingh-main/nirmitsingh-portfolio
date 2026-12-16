# Nirmit Singh — Research & Engineering Portfolio

Personal research and engineering portfolio for **Nirmit Singh** (B.Tech Computer Science & Engineering, VIT-AP University), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js**, **GSAP + ScrollTrigger**, **Lenis**, and **Framer Motion**.

## Highlights

- **Interactive 3D Quantum-Orbital Hero**: Custom Three.js harmonic manifold with cursor perturbation and click excitation on desktop, paired with a lightweight SVG orbital fallback on mobile and `prefers-reduced-motion`.
- **Interactive Research Lab**: Five domain playgrounds (Machine Learning, Computer Vision, Scientific ML, Quantum Computing, High-Performance Computing) with live HTML5 Canvas simulations and perturbation controls.
- **Selected Case Studies (`/projects/[slug]`)**: Dedicated static-generated routes for `XENON-QAI`, `SYNAPS`, `CONFLUX`, `AstroGuard`, `iQOO Wellness AI Engine`, and `MediBot`, featuring interactive scientific/system architecture diagrams.
- **Central Profile Data**: Edit `src/data/profile.ts` to update projects, academic metrics, skills, certifications, or experience without touching UI components.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Optional Public CV Download

To avoid exposing private contact details (phone number or residential address), no raw CV PDF is bundled by default. To enable the CV download button in the hero:

1. Place a redacted public CV PDF at `public/cv/Nirmit_Singh_CV.pdf`.
2. Update `publicCvPath` in `src/data/profile.ts` to `"/cv/Nirmit_Singh_CV.pdf"`.

## Deploying to Vercel

1. Push this repository to GitHub (`main` branch).
2. Go to [Vercel](https://vercel.com/new) and import `NirmitSingh-main/nirmitsingh-portfolio`.
3. Keep the default **Next.js** framework preset (no custom build overrides needed).
4. Optionally add `NEXT_PUBLIC_SITE_URL` in Project Settings -> Environment Variables.
5. Click **Deploy**.
