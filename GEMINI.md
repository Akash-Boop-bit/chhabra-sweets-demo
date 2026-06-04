# Chhabra Sweets - Project Instructions

This project is a premium, cinematic Next.js website for Chhabra Sweets, Panipat.

## Architecture & Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS v4 (CSS-based configuration in `globals.css`)
- **Animations:** GSAP 3 + ScrollTrigger (Client-side only)
- **Icons:** Lucide React (Note: Social icons are hardcoded SVGs in `Footer.tsx` due to library removals)
- **Fonts:** Google Fonts (Playfair Display, Cormorant Garamond, Cinzel Decorative, Outfit)

## Development Workflow
- **Image Management:** Use the `public/images/` folder for all local assets. Ensure filenames match the spec (`sweet-1.jpg`, `hero-bg.jpg`, etc.).
- **GSAP Registration:** Always register GSAP plugins within a `useEffect` or `useLayoutEffect` to avoid SSR issues.
- **Tailwind v4:** Do not use `tailwind.config.ts` for theme extensions; use the `@theme` block in `app/globals.css`.

## Coding Standards
- **Component Pattern:** Use `"use client"` for components requiring GSAP or Lucide icons.
- **Optimization:** Always use `next/image` for images with appropriate `priority` or `loading="lazy"` attributes.
- **Responsiveness:** Use Tailwind's utility classes combined with fluid typography (`clamp`) where specified.

## Known Constraints
- **Social Icons:** Lucide v1.0+ does not include brand logos. Use the custom SVG components defined in `Footer.tsx`.
- **Path Aliases:** `@/*` is mapped to `./*` (root-level structure, no `src` folder).
