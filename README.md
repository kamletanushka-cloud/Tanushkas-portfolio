# Tanushka Kamle — 3D Portfolio

Scroll-driven 3D portfolio: **one fixed WebGL canvas, one set of 36 cards**
(18 project screenshots, twice) that travel and morph between every section.
No per-section carousels; cards are created once and never destroyed.

**Live:** https://kamletanushka-cloud.github.io/Tanushkas-portfolio/

## Stack
- Three.js (ES module, CDN) — slightly curved 16:10 card planes, soft shadows
- GSAP ScrollTrigger (`scrub: 1`, pinned stage) — formation interpolation with
  position lerp + quaternion slerp, `power2.inOut`, per-card delay, exact reverse
- Lenis — smooth scrolling
- Instrument Serif / Inter / IBM Plex Mono · `#E5E2DF` · plum `#5B2A86`
- No build step: `index.html` + `assets.js` (compressed screenshot textures)

## Sections / formations
1. **Hero** — dense S-curve (`CatmullRomCurve3`) across the headline, slow drift,
   headline motion-blur exit
2. **Process** — two diagonal fanned stacks; category hover (AI/Web/Games/Tools)
   pulls matching cards flat to centre
3. **Statement** — curved horizontal band, dark pill email input with typing placeholder
4. **Tunnel** — concentric rotating rings, camera flies through, background
   off-white → near-black → plum radial, word-by-word text, real stats
5. **Selected Work** — plum gradient, 4-column grid (2 on mobile), play buttons,
   modal with screenshot, live + GitHub links; WebGL cards land in the grid slots
6. **Phone** — mockup scrolling SafeSight, two card rows sliding opposite behind it
7. **About** — certifications, skills, Beyond Code, journey
8. **Contact** — form (mailto compose) + socials

18 projects, newest first: CampusConnect, SafeSight, Commit Critter, GlamCam, Price Prophet,
PosePlay, StackSleuth, ReelRoom, ScamShield UPI, Museboard, J.A.R.V.I.S. Atelier,
PaperTrail, Exhibit A, J.A.R.V.I.S., Portfolio, Bestseller Lens, Voice Assistant,
Brew & Beyond.

Mobile uses fewer cards and a simpler tunnel; `prefers-reduced-motion` disables
drift and smooth scrolling. All text is real HTML.
