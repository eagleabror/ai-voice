# Project memory

## Product intent & audience

- Landing page for an AI-powered video editing course (React + TS + Vite + Tailwind + lucide-react), full site in Uzbek (Latin script).
- Core promise: "Gapiring yoki yozing. Montajni AI qiladi." — AI agents edit raw video, make Reels, generate video from text, clone voice/lip-sync, automate social content.
- Audience: SMM specialists, marketers, creators, bloggers, business owners, video editors, agencies. High-conversion education/product hybrid.

## Brand personality & voice

- Premium, minimal, editorial — premium AI SaaS feel, not a generic AI template.
- Uzbek copy throughout; benefit-driven, direct tone.

## Visual design & UX direction

- Palette: bg #F8F7F2 (warm off-white), text #151515, accent lime #C7F36B, secondary bg #EEEEEA, subtle gray borders.
- Typography: modern sans (Inter/Geist), large editorial headlines, generous whitespace, rounded cards, minimal shadows, smooth transitions.
- Avoid: gradients, many colors, heavy animation, clutter.
- 15 sections implemented: sticky nav, hero with AI editor mockup, before/after style showcase (Brooks/Volt/Kallaway/Custom), text-to-video split with 5-step workflow, problem/solution cards, interactive savings calculator, expandable curriculum (4 modules), free lesson, results, course content cards, single pricing card, instructor, FAQ accordion, final CTA, footer.
- Mobile-first responsive; smooth scrolling, mobile hamburger menu, scroll-in animations, hover effects; semantic HTML and accessibility expected.

## Decisions, constraints & rationale

- Config centralized in `src/config.ts`: course price, Telegram/Instagram links, instructor bio, results stats — easy to edit later.
- No invented testimonials, stats, names, or prices. Results/pricing use clearly marked placeholders; price currently shown as "Narx tez orada".
- Video thumbnails and portraits are stock placeholders to be swapped for real assets.
- No fake functionality; calculator fully functional (Reels/month, price per Reel, AI subscription → monthly/annual savings).
- Typecheck and production build pass.

## Open questions & assumptions

- Real course price, Telegram URL, Instagram link, instructor details, and real results/case-study data not yet supplied — pending client input.
- Sample videos unavailable; placeholders used for before/after showcase and free lesson player.
- Brand "AI STUDIO" is a text-based working logo; may be replaced.