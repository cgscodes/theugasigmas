# Homepage Concepts — Checkpoint B

Figma file: https://www.figma.com/design/WnLIbT2wDFEQ8DmriR5hqr/Zeta-Nu-Website-Phase-1-Design-Foundation

All imagery blocks are labeled placeholders. Concepts use only the verified public source structure and provisional copy. Desktop and mobile frames are provided; tablet behavior is described as fluid reflow rather than a separate high fidelity artboard.

## A — Collegiate Institution

Figma: https://www.figma.com/design/WnLIbT2wDFEQ8DmriR5hqr/Zeta-Nu-Website-Phase-1-Design-Foundation?node-id=3-3

Composition: full-width cinematic hero, direct headline and membership action, followed by principle-led introduction and two story cards. Type: Unbounded display with Bodoni editorial support. Strongest immediate recruitment path and easiest story to scan. Mobile stacks content and keeps membership visible. A real chapter video/image and static fallback are essential; without them the hero is only a dark placeholder.

## B — Living Archive

Figma: https://www.figma.com/design/WnLIbT2wDFEQ8DmriR5hqr/Zeta-Nu-Website-Phase-1-Design-Foundation?node-id=3-44

Composition: split hero with editorial headline in a text column and archive image area, followed by expansive history/story modules and a low-key membership action. Type: Bodoni Moda leads. This gives verified history more space and context. The split needs a careful tablet breakpoint and real archival image permissions. Gallery cards remain placeholders.

## C — Contemporary Brotherhood

Figma: https://www.figma.com/design/WnLIbT2wDFEQ8DmriR5hqr/Zeta-Nu-Website-Phase-1-Design-Foundation?node-id=3-85

Composition: blue editorial panel paired with an asymmetric documentary photo placeholder, then an offset story collage. Type: Unbounded with functional Montserrat. This has the strongest contemporary cultural energy and can extend into campaigns. At mobile widths the split must stack without losing image/story hierarchy. The user selected C as the preferred direction.

### Hero motion states

Figma includes a [motion-enabled montage state](https://www.figma.com/design/WnLIbT2wDFEQ8DmriR5hqr/Zeta-Nu-Website-Phase-1-Design-Foundation?node-id=8-2) and a [static poster fallback](https://www.figma.com/design/WnLIbT2wDFEQ8DmriR5hqr/Zeta-Nu-Website-Phase-1-Design-Foundation?node-id=8-13). The video should use real, approved chapter footage. Show the poster immediately; start muted playback by default only when autoplay is allowed and the visitor has not requested reduced motion. Keep a visible pause/play control. If playback is blocked, motion is reduced, or loading fails, keep the poster and the same headline and CTA. Do not autoplay audio. On mobile, prefer poster-first loading and only request the video when conditions and performance budget permit.

## Recommendation

Use A as the homepage structure to carry into the selected direction: it gives prospective members a clear next step and supports institutional identity. Carry B's editorial treatment into the history area and C's documentary photography into verified story modules. This is a recommendation for review, not a selected design. The hero media and headline treatment need a decision once footage and brand rules are available.

## Accessibility and technical feasibility

Keep hero content readable over image/video with a robust overlay, provide a poster image and pause controls, respect reduced motion, and never autoplay audio. Maintain visible focus, keyboard order, readable type, and adequate contrast. Keep labels and recruitment action as HTML text in implementation. The current Figma placeholders cannot verify final image contrast or motion behavior. Static Astro content can support all three concepts; only video playback or other intentional interactions need client JavaScript.

## Unresolved visual decisions

- Whether national standards require Arial or permit the proposed chapter type system on the website.
- Approved chapter photography/video, crop permissions, and who can approve those assets.
- Whether the hero should use video, a still image, or a responsive choice based on available footage and performance.
- Final membership CTA wording and approved destinations.
- Whether the homepage displays verified alumni stories and upcoming events.
- Tablet-specific composition and final responsive image crops.
- Final montage length, clips, encoding, mobile delivery strategy, and video performance budget.
