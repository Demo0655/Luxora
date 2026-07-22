# LUXORA — Luxury 3D Jewellery Website

A cinematic, dark-themed jewellery e-commerce front end built with React,
Vite, Three.js / React Three Fiber, GSAP, and Framer Motion.

## What's implemented (real, working code)

- **Hero**: physically-based diamond (real transmission/refraction via
  `MeshTransmissionMaterial`, procedural geometry — no model file needed),
  cursor-reactive lighting, instanced gold-dust particles, GSAP
  ScrollTrigger driving scale/particle spread as you scroll.
- **Adaptive performance**: a device-tier heuristic (`src/utils/deviceCapability.js`)
  picks DPR, particle count, shadow quality, and transmission sample count
  once at mount — no benchmarking cost, degrades gracefully on low-end/mobile.
- **Route-level code splitting**: only Home ships in the initial bundle;
  every other page (all Three.js-heavy) lazy-loads on navigation. Vendor
  chunks (`three`, `r3f`, `motion`) are split separately for caching.
- **Pages**: Home, Collections (with category filtering), Product Detail
  (live 3D ring viewer with orbit controls + metal swap), Build Your
  Jewellery (real-time configurator), About, Services, Contact (working
  form state), 404.
- **Micro-interactions**: magnetic buttons, custom luxury cursor, tilt-hover
  product cards, animated splash screen, glassmorphism navbar.
- **SEO scaffolding**: `react-helmet-async` per-page titles/descriptions.

## What's intentionally scaffolded, not built out

The original brief asked for a full e-commerce platform — cart, checkout,
payments, user accounts/dashboard, AR try-on, multi-language, an admin CMS,
and dozens of additional pages (blog, FAQ, press). That's a multi-week,
multi-engineer build, not a single pass. The folder structure
(`context/`, `services/`, `routes/`) is laid out to receive that work, and
the component patterns here (adaptive 3D, lazy routes, design tokens)
are meant to extend cleanly into it.

Product imagery is a styled gradient + line-art placeholder rather than
photography — swap `ProductCard`'s `.product-card__art` for real images or
render passes when you have them.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build locally
```

## Design tokens

See `src/styles/tokens.css` — palette (matte black / champagne gold / rose
gold / diamond white), the Cormorant + Manrope type pairing, and spacing
scale. Change these first if you want to retheme.
