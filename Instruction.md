Project Context & Objective
Build a premium presentation web app in strict Apple-style minimalism for clinic employees in Lithuania.  
All slide content must be in Lithuanian.  
The app must feel calm, modern, precise, and cinematic, with clean architecture and consistent motion language.

1) Architecture First (Non-Negotiable)

Strict Modularity
- Keep each file focused and short (target up to 150-200 lines).
- Separate concerns: structure, logic, styling, motion config, and data should not be mixed in one large file.

Slide Isolation
- Each slide is its own component/file (for example `Slide01.tsx`, `Slide02.tsx`).
- If a slide has complex content, split into subcomponents (for example `Slide02Chart.tsx`, `Slide02Points.tsx`).
- Reusable primitives (TitleBlock, GlassCard, StatItem, etc.) must live in shared UI folders.

Global Orchestration
- Use one top-level container (`PresentationShell`) to manage:
  - active slide index,
  - transition direction,
  - keyboard / button navigation,
  - global overlay/navigation states.
- Slides must stay stateless whenever possible; pass data through props.

Data & Assets
- Keep assets in dedicated folders (`/assets/images`, `/assets/icons`).
- Keep slide text/content in structured data files (`/data/slides`), not hardcoded inside UI.
- No magic values duplicated across files; use shared tokens/constants.

Suggested Folder Structure
- `src/app/` -> shell, routing, providers
- `src/slides/` -> one folder per slide
- `src/components/ui/` -> shared minimal UI primitives
- `src/components/navigation/` -> next button, slide picker, controls
- `src/styles/` -> tokens, globals, utilities
- `src/motion/` -> shared animation variants/transitions
- `src/data/` -> slide metadata/content

2) Design Language: Apple Minimalism + Subtle Liquid Glass

Visual Principles
- Prioritize whitespace, alignment precision, and visual rhythm.
- Remove decorative noise. Every element must have purpose.
- Avoid “container-inside-container” clutter unless functional.

Color & Surfaces
- Base background: deep black / near-black (`#000000` to `#0A0A0A`).
- Use subtle gradient atmospheres inspired by Apple Intelligence colors:
  deep violet, electric blue, warm amber.
- Glass surfaces are allowed, but restrained:
  low opacity, soft blur, thin 1px border, strong contrast readability.

Typography
- Primary font: `SF Pro Rounded` (or San Francisco family fallback).
- Clear hierarchy:
  - Hero title (large, tight tracking),
  - supporting line (optional, quieter),
  - body text (high readability).
- Never overuse bold. Prefer medium/semibold with spacing precision.

Shapes & Controls
- Rounded corners everywhere (`xl` to pill, depending on function).
- Controls should feel tactile but minimal: subtle hover/focus, no aggressive shadows.
- Primary navigation controls should stay in consistent fixed positions.

3) Motion System (Modern, Smooth, Consistent)

Motion Philosophy
- Animation must communicate structure and hierarchy, not decoration.
- Prefer spring-based or eased transitions with natural acceleration/deceleration.

Required Transition Rules
- Slide transition:
  - outgoing slide: soft fade + directional shift,
  - incoming slide: delayed fade-in + slight counter-shift.
- Prevent layer collisions during transitions (strict mount/unmount timing).
- No abrupt opacity cuts unless explicitly intentional.

Element-Level Animation
- Apply staggered reveal for grouped elements:
  title -> subtitle -> media -> details.
- Keep delays subtle and consistent across all slides.
- Animate only meaningful properties (`opacity`, `transform`, blur/scale carefully).

Performance Rules
- Prefer GPU-friendly transforms.
- Avoid layout-thrashing animations.
- Keep frame rate stable under typical laptop hardware.

4) Navigation & Interaction Standards

Core Navigation
- Global `Next` control must exist on every slide and stay fixed in one position.
- Optional `Previous` support is recommended for keyboard and accessibility.

Slide Picker
- Bottom expandable navigation bar can be used for direct jump to any slide.
- It must open/close predictably, close after selection, and preserve clean z-index layering.

Interaction Consistency
- Same interaction patterns on every slide.
- Keyboard support:
  - `ArrowRight` -> next
  - `ArrowLeft` -> previous
  - `Escape` -> close navigation overlays

5) Quality Bar for Every Slide/Element

For each new slide and each important element:
- Follow shared spacing/typography tokens.
- Use shared motion presets (do not invent ad-hoc timings).
- Respect component boundaries and naming conventions.
- Ensure visual balance on desktop and mobile widths.
- Validate readability contrast in dark mode.
- Always balance composition by content type and count (text, media, mixed):
  avoid large empty areas, avoid cramped clusters, and dynamically align blocks so the slide feels centered and visually weighted correctly.

6) Execution Protocol for AI

- Do not guess complex design decisions; default to minimal Apple-like clarity.
- Build iteratively:
  1) shell/layout + navigation,
  2) first slide structure,
  3) motion system,
  4) slide-by-slide content.
- Do not auto-generate many slides without explicit user request.
- Add only what is requested; keep architecture ready for scaling.

Recommended Stack
- React + TypeScript
- Tailwind CSS (or token-based CSS architecture)
- Framer Motion for production-quality transitions

