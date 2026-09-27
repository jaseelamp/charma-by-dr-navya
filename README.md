# CHARMA by Dr. Navya

Static multi-page website using HTML5, Bootstrap 5 grid, custom CSS, vanilla JavaScript, Three.js, GLSL, GSAP and ScrollTrigger. No framework or build step.

## Preview

Run `python3 -m http.server 4173 --directory dist` and open http://localhost:4173.

## Implemented

- Nine principal pages and six treatment editorial pages.
- Procedural skin lens, cursor-driven soft lighting and ripples, scroll-driven collagen-inspired curves, particle wordmark, cinematic page transitions.
- Mobile swipe galleries, accessible native menu dialog, keyboard focus, reduced motion, motion toggle, WebGL fallback, adaptive rendering, lazy scene activation and disposal.
- Consultation preparation note with text download. This does not book or submit anything, collect contact details, or store patient data.
- Unique titles, descriptions, canonical links, Open Graph text metadata, semantic headings and favicon.

## Content needed before clinic launch

1. Authorised portrait of Dr. Navya, verified biography, qualifications and professional registration details. Current editorial monogram is intentional and does not depict a doctor.
2. Real clinic address, hours, phone/email and booking destination. Booking/contact pages disclose current availability.
3. Licensed/approved campaign videos in WebM/MP4. Current experience uses generated editorial stills and live WebGL; it is not video footage. Lazy playback support exists in `dist/js/main.js` for future `video[data-src]` elements.
4. Only genuine, authorised results photographs and approved testimonials. These sections have been omitted rather than fabricated.

## Assets

The three images in `dist/assets/images` were generated for this design. They represent anonymous beauty subjects, not Dr. Navya, patients, treatment outcomes, or actual clinic premises. Source prompts: close-up natural skin in warm light; glossy dark hair; water over adult hand/forearm.

Libraries are locally vendored from their official npm distributions: Three.js 0.170.0 (MIT), GSAP/ScrollTrigger 3.12.5 (license in source), Bootstrap grid 5.3.3 (MIT). Review applicable licenses for final commercial release. Typography loads Cormorant Garamond and Manrope from Google Fonts, with system serif/sans fallbacks.

Canonical origin is the private Sites address; update canonical and Open Graph URLs when moving to a clinic domain.
