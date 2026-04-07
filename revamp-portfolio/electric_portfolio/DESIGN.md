# Design System Specification: High-End Editorial Resume Experience

## 1. Overview & Creative North Star
### The Creative North Star: "The Digital Curator"
This design system moves away from the "form-filler" aesthetic of traditional resume builders and toward a high-end, editorial portfolio experience. It treats personal professional data as a curated exhibition. We break the "template" look through intentional asymmetry, overlapping elements, and extreme tonal depth. 

The goal is to provide a "Liquid Professionalism"—a mobile-first experience that feels as fluid as a modern magazine but as precise as a terminal interface. We achieve this by prioritizing negative space and optical weight over structural lines.

---

## 2. Colors & Tonal Depth
The palette is rooted in a "Deep Charcoal" ecosystem, using electric blue as a surgical strike of energy rather than a broad wash.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders for sectioning are strictly prohibited. Boundaries must be defined solely through background color shifts or subtle tonal transitions. For example, a `surface-container-low` section sitting on a `surface` background provides all the definition needed.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—stacked sheets of frosted glass.
*   **Base Layer (`surface` / `#0e0e0e`):** The canvas.
*   **Structural Layer (`surface-container-low` / `#131313`):** Large section groupings.
*   **Content Layer (`surface-container` / `#1a1a1a`):** Main interactive cards.
*   **Elevated Layer (`surface-container-highest` / `#262626`):** Modals, popovers, or active states.

### The "Glass & Gradient" Rule
To move beyond a "standard" feel, use Glassmorphism for floating elements. Use semi-transparent `surface-variant` colors with a `backdrop-filter: blur(20px)`. 

**Signature Texture:** Main CTAs should not be flat. Use a linear gradient transitioning from `primary_dim` (#0070eb) to `primary` (#85adff) at a 135-degree angle to provide "soul" and a sense of light source.

---

## 3. Typography
We use **Inter** for its mathematical precision and neutral character, allowing the content to lead.

*   **Display (lg/md/sm):** Used for candidate names or "Hero" metrics. Use `display-lg` (3.5rem) with a `-0.02em` letter-spacing to create an authoritative, editorial impact.
*   **Headline (lg/md/sm):** Reserved for section headers (e.g., "Experience," "Education"). Pair `headline-sm` with `primary` color accents to draw the eye.
*   **Body (lg/md/sm):** The workhorse. `body-md` (0.875rem) is the default for descriptions. Ensure a line-height of `1.6` for maximum readability against the dark background.
*   **Labels (md/sm):** Used for metadata (dates, locations). Always uppercase with `+0.05em` letter-spacing to distinguish from body copy.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering**, not structural rigidity.

*   **The Layering Principle:** Stack `surface-container` tiers to create "soft lift." A `surface-container-lowest` card placed on a `surface-container-low` section creates a natural inset effect.
*   **Ambient Shadows:** For floating elements, use extra-diffused shadows. 
    *   *Spec:* `offset: 0px 20px, blur: 40px, color: rgba(0, 0, 0, 0.4)`. 
    *   Never use pure black shadows; use a tinted version of the surface color to mimic natural light.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at **15% opacity**. Total opacity borders are forbidden.
*   **Glassmorphism:** Use `surface_variant` at 60% opacity with a `saturate(180%)` and `blur(12px)` filter for mobile navigation bars and floating action buttons.

---

## 5. Components

### Buttons
*   **Primary:** Gradient fill (`primary_dim` to `primary`), `xl` (1.5rem) corner radius. No border. White text (`on_primary_fixed`).
*   **Secondary:** `surface-container-highest` background. Subtle `outline-variant` (15% opacity) "Ghost Border."
*   **Tertiary:** Ghost style. No background. `primary` text color.

### Cards & Lists
*   **The Card Rule:** No divider lines. Separate "Work Experience" items using `xl` (1.5rem) vertical spacing or by nesting them in individual `surface-container` cards with `lg` (1.0rem) corner radii.
*   **Lists:** Leading elements (icons/logos) should be housed in a `surface-variant` circle or soft-square to create a "container within a container" feel.

### Input Fields
*   **Default:** `surface-container-highest` background. `md` (0.75rem) corner radius. 
*   **Active State:** 1px `primary` border (this is the only exception to the No-Line rule—to indicate focus).
*   **Helper Text:** Use `label-sm` in `on_surface_variant`.

### Resume-Specific Components
*   **Skill Tags:** Use `secondary_container` with `on_secondary_container` text. High-pill shape (`full` radius).
*   **Timeline Node:** A 2px vertical track using `surface-variant` with `primary` circular nodes. No harsh lines; the track should fade out at the top and bottom using a transparent-to-solid gradient.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical layouts on desktop (e.g., a wide left column for experience and a narrow right column for skills/meta).
*   **Do** leverage `primary_container` (#6c9fff) for subtle background highlights behind important text blocks.
*   **Do** prioritize "Mobile-First" by ensuring all touch targets are at least 48px height.
*   **Do** use `surface_bright` for hover states to create a "glow" effect.

### Don't
*   **Don't** use 100% white (#FFFFFF) for long-form body text. Use `on_surface_variant` (#adaaaa) to reduce eye strain in dark mode.
*   **Don't** use sharp 90-degree corners. Everything must feel approachable via the `lg` (1rem) or `xl` (1.5rem) radius scale.
*   **Don't** use standard "drop shadows" that look like offset black circles. Keep them diffused and centered.
*   **Don't** use more than one "Electric Blue" (`primary`) element as a focal point per screen-fold. Overuse diminishes the premium feel.