# Project memory

## Product intent & audience

- Personal portfolio homepage for Harish Kumar (AI/ML enthusiast, software developer, CS student); audience is recruiters/visitors viewing a cinematic hero landing.
- Current scope: hero/homepage only — no About/Skills/Projects/Contact sections below or extra pages.
- User supplied a final/approved background WebP (1429×803, night sky, full moon, bird, coconut palms, hills, clouds) — it is the source of truth; do not regenerate/replace/reinterpret the scene.

## Brand personality & voice

- Monochrome, cinematic, premium, artistic; restrained rather than flashy. Voice: minimal, elegant, no invented stats or achievements.

## Visual design & UX direction

- Strict monochrome palette: #000000, #101010, #FFFFFF, #C7C7C7, #777777. No blue/purple/pink/colorful gradients.
- Background is built from generated transparent PNG layers derived from the supplied image: fixed base landscape with sky removed, extracted sky/cloud layer, and a separate stationary moon layer. Never use the full original image (or a second complete copy) as an animation layer.
- Sky/cloud layer motion (revised per user): slow, seamless horizontal drift side-to-side over ~240s with a smooth loop, mimicking natural cloud movement — replaced the earlier whole-layer rotation. Moon, palms, hills, and foreground stay fixed.
- Bird: not safely separable in the flattened raster — no clean boundary — so it remains fixed in the landscape; no fake bird layer was fabricated.
- GSAP intro timeline (~5–7s): black → fade in → logo/nav stagger → "HELLO, I'M" → blur-to-sharp "HARISH KUMAR" (dominant element) → tagline ("Building intelligent solutions. Creating impact." / "AI/ML Enthusiast | Software Developer") → buttons/socials. No bouncing/aggressive zoom.
- Header: "HK." logo top-left; uppercase minimal nav (HOME/ABOUT/SKILLS/PROJECTS/EXPERIENCE/CONTACT) with hover underline animation, transparent bg; mobile menu needed.
- Floating muted edge labels (CS STUDENT, AI/ML, RELIANCE FOUNDATION SCHOLAR, SINGULARITY RESEARCH LAB, PRAJNA KRITRIMA LAB, PROJECT BUILDER) with subtle float; reduce/hide on small screens; never overlap heading.
- CTAs: EXPLORE MY WORK / DOWNLOAD RESUME — thin borders, monochrome, subtle fill-on-hover. Resume is placeholder only.
- Bottom: GitHub | LinkedIn | Email (GitHub: https://github.com/harish18chappati), "SCROLL TO EXPLORE" indicator, "LET'S CONNECT →".
- Atmosphere: subtle moon glow, dust particles, minimal depth.
- Performance: GSAP for timelines, CSS keyframes for continuous effects, transform/opacity only, `prefers-reduced-motion`, no horizontal scroll/layout shift; homepage responsive.

## Decisions, constraints & rationale

- Layering approach (user-mandated): genuine independent sky animation via pixel segmentation — sky/clouds extracted into a transparent PNG, moon cut into its own layer, sky removed from the base with an aligned mask to avoid ghost/doubled clouds. Sky separation done via luminance + fixed horizon mask from the flattened raster.
- Honesty rule (reinforced by user): if accurate image segmentation can't be performed programmatically, state the missing image-processing step rather than faking it with duplicate images.
- Cloud motion must feel like real clouds: only the extracted sky layer animates (horizontal drift, not rotation); landscape, moon, and content stay fixed; drift continues after intro.
- GSAP is the only added animation dependency; animations respect existing `.bolt/prompt` conventions (JSX, Tailwind, lucide-react, `@/` alias).
- Build passes and generated assets load; live visual verification of motion isn't possible in this environment — user asked to visually verify trees/hills/moon stay stationary while clouds drift.
- Stylesheet edits previously hit matching-string guards and once broke a media-query boundary; old full-image CSS was removed and the boundary restored — keep implementation unambiguously single-source and layered.

## Open questions & assumptions

- Resume file not yet provided — placeholder behavior in place.
- LinkedIn URL and email address unknown — not fabricated.
- Bird remains fixed within the landscape; whether the user wants a separately extracted bird layer is unresolved (extraction is not safely possible from the flattened raster).
- Visual confirmation of the new drift (clouds move naturally, everything else stable) still pending user review.
- Future sections (About/Skills/etc.) deferred; navigation links exist but no target sections yet.