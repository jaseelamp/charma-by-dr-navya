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
3. Optional clinic-owned campaign films. The hero currently uses a licensed, compressed MP4 of a stock model applying serum, not an actual clinic patient or endorsement.
4. Only genuine, authorised results photographs and approved testimonials. These sections have been omitted rather than fabricated.

## Assets

The three images in `dist/assets/images` were generated for this design. They represent anonymous beauty subjects, not Dr. Navya, patients, treatment outcomes, or actual clinic premises. Source prompts: close-up natural skin in warm light; glossy dark hair; water over adult hand/forearm.

Libraries are locally vendored from their official npm distributions: Three.js 0.170.0 (MIT), GSAP/ScrollTrigger 3.12.5 (license in source), Bootstrap grid 5.3.3 (MIT). Review applicable licenses for final commercial release. Typography loads Cormorant Garamond and Manrope from Google Fonts, with system serif/sans fallbacks.

Canonical origin is the private Sites address; update canonical and Open Graph URLs when moving to a clinic domain.

## September 2026 editorial expansion

Reduced oversized section spacing; added Charma seal and brand ribbon, interactive three-topic WebGL Skin Atlas, consultation principles, expandable FAQs, and Skin Notes with AAD reading links.

Hero video: Ron Lach, Pexels, https://www.pexels.com/video/close-up-video-of-woman-applying-serum-on-her-face-8131889/ under https://www.pexels.com/license/ . 14-second muted excerpt, 1600px H.264 MP4, approximately 1.6 MB. Stock model; no patient or endorsement claim. Playback pauses offscreen, on reduced motion, when the page is hidden, and via controls.

## Original dark hero restoration

The local hero now uses `charma-original-skin.mp4`: a silent 16-second cinematic camera-movement loop made from the original generated campaign image. A cosine-eased 2.5% push-in returns to its starting frame without a jump. Original desktop and mobile espresso overlays are restored, with no additional video colour filter. This is an animated still, not newly filmed or AI-generated subject movement. The earlier stock clip is retained but no longer used by the hero.

## Doctor photograph
User-supplied Dr. Navya event photograph restored for clarity with image generation and installed on the homepage, About and Dr. Navya profile. Original and enhanced full-resolution files are retained in assets/originals. No credentials or event details were inferred.
