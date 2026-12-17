# Clinic media handoff

Place approved clinic assets in `dist/assets/clinic/`, then populate `dist/js/clinic-media.js`.

- Photos: 6–10 landscape photographs of the entrance, reception, waiting area, consultation and treatment rooms. WebP/JPEG, ideally 1600–2400px wide. Add accurate alt text and captions. Include only people who have consented.
- Film: landscape MP4/H.264 with a still poster. A 15–30 second entrance-to-reception walkthrough gives the sense of entering the clinic. The viewer uses native playback controls and never autoplays sound.
- 360: a stitched equirectangular panorama with a 2:1 aspect ratio, ideally 4096×2048 JPEG. A normal photograph is not a 360 panorama. The viewer supports mouse dragging, touch dragging and arrow keys.
- Connected multi-room tour: supply an approved HTTPS embed URL, e.g. an existing clinic virtual tour. The current single-panorama viewer allows looking around one position; physical movement between rooms requires a walkthrough film or a multi-room tour provider.

Until media is configured, the public controls remain disabled with accurate coming-soon labels. No invented clinic photos or footage have been used.
