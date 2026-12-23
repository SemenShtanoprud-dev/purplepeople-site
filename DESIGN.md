---
name: Purple People
description: A dark concert stage where violet light lands on whatever is performing — a vocal school in Kharkiv.
colors:
  ink-night: "#07030f"
  ink-indigo: "#12052e"
  plum-panel: "#140a2b"
  plum-card: "#221242"
  stage-violet: "#7a2cf0"
  indigo-pulse: "#5640ff"
  spotlight-pink: "#f25cd8"
  afterglow-pink: "#ffc9f4"
  stage-white: "#f4eeff"
  muted-lilac: "#a99bc7"
  hairline: "#f4eeff24"
  error-rose: "#ff6b8b"
typography:
  display:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 14.5vw, 15rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 7vw, 7rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "0em"
  title:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 2.2rem)"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "0em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.3em"
  button:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.08em"
rounded:
  pill: "999px"
  panel: "32px"
  card: "28px"
  card-sm: "24px"
  photo: "22px"
  field: "16px"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  grid-gap: "16px"
  card-pad: "1.8rem"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.stage-white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "1.1em 2.2em"
  button-hover:
    backgroundColor: "{colors.stage-white}"
    textColor: "{colors.ink-night}"
  chip:
    backgroundColor: "{colors.ink-night}"
    textColor: "{colors.stage-white}"
    rounded: "{rounded.pill}"
    padding: "0.45em 1em"
  card-fact:
    backgroundColor: "{colors.ink-night}"
    textColor: "{colors.stage-white}"
    rounded: "{rounded.card}"
    padding: "1.8rem"
  card-service:
    backgroundColor: "{colors.plum-card}"
    textColor: "{colors.stage-white}"
    rounded: "{rounded.card}"
    padding: "2rem"
  card-plan:
    backgroundColor: "{colors.ink-night}"
    textColor: "{colors.stage-white}"
    rounded: "{rounded.card-sm}"
    padding: "1.8rem"
  field:
    backgroundColor: "{colors.plum-panel}"
    textColor: "{colors.stage-white}"
    rounded: "{rounded.field}"
    padding: "0.95em 1.1em"
  panel-dialog:
    backgroundColor: "{colors.ink-indigo}"
    textColor: "{colors.stage-white}"
    rounded: "{rounded.panel}"
    padding: "44px"
---

# Design System: Purple People

## Overview

**Creative North Star: "The Concert Stage at Night"**

The site is a dark hall before a show. The page itself is near-black ink; light is not spread evenly but arrives where something is performing: a violet aurora behind the title, a pink glow around a portrait, a slow nebula drifting behind the sections. Content is the performer, the dark is the room. It is meant to feel warm and premium: warm because of the pink spotlight, rounded forms and real human photography; premium because of restraint, huge confident type and almost no ornament beyond light.

The system exists to make a parent, an adult beginner, an aspiring artist and an event client all feel that a real stage is behind this school. Poster-scale Unbounded capitals carry the voice, Manrope carries the explanations, and motion is staged like lighting cues: expo-out entrances, scroll-scrubbed reveals, a marquee that speeds up with the visitor.

It rejects four things, all confirmed: the generic template site (white cards, stock icons, a blue button, interchangeable About/Services/Reviews blocks); cyberpunk and neon excess; a childish cartoon school look; and dry corporate sterility.

**Key Characteristics:**
- Near-black ink surfaces with one violet light source and one pink accent.
- Poster-scale uppercase display type against calm, readable body copy.
- Depth made by glow and tonal layers, never by heavy black drop shadows or blur.
- Large soft radii (22–32px) and pills; hairline borders instead of fills to separate.
- Motion as lighting: one easing family, scrubbed to scroll, always disabled for reduced-motion users.
- The palette is provisional by the owner's decision (the name Purple People is fixed, the colours may change); roles and names below should survive a recolour.

## Colors

A night palette: ink-black grounds, one electric violet, one spotlight pink, and a pale lilac-white for type. Colours are saturated only where light "hits".

### Primary
- **Stage Violet** (#7a2cf0): the main light. Fills for glows, gradients, the nebula behind sections and the founder card tint. Almost never a flat button fill.
- **Indigo Pulse** (#5640ff): a cooler secondary light, used only inside the drifting backdrop nebula so the violet does not look flat.

### Secondary
- **Spotlight Pink** (#f25cd8): the hot accent. Eyebrow labels, service numbers, hover borders, the price gradient end, the "open" arrow badge and the cursor bubble.
- **Afterglow Pink** (#ffc9f4): the second hero word ("PEOPLE"); a pale pink that reads as light already spent on the letters.

### Neutral
- **Ink Night** (#07030f): page ground, text-on-light, and the base of every overlay (menu, dialog scrim, viewer).
- **Ink Indigo** (#12052e): the dark end of the hero aurora fallback and the dialog's shadow-side gradient stop.
- **Plum Panel** (#140a2b): photo tile placeholder and select-option background.
- **Plum Card** (#221242): service cards (used at about 72% opacity over the nebula).
- **Stage White** (#f4eeff): all primary text and the button outline; a slightly violet white, never pure #fff.
- **Muted Lilac** (#a99bc7): secondary text, descriptions, list rows, form labels.
- **Hairline** (#f4eeff at 14%): every border and divider.
- **Error Rose** (#ff6b8b): invalid field border; its text twin is lighter (#ff8fa8).

### Named Rules
**The One Spotlight Rule.** Pink marks the single hottest thing in view (a label, a number, a hover edge). Violet is light and glow, pink is the point of attention. Never pink body text, never pink backgrounds for large areas.

**The No Pure White, No Pure Black Rule.** Light is Stage White (#f4eeff) and dark is Ink Night (#07030f). Tint every neutral toward violet.

## Typography

**Display / Headline / Title Font:** Unbounded (weights 500, 700, 900; Latin + Cyrillic), fallback `system-ui, sans-serif`.
**Body / Label Font:** Manrope (variable; Latin + Cyrillic), fallback `system-ui, sans-serif`.

Unbounded is wide, heavy and slightly futuristic; set only in uppercase, tight and large, it behaves like a concert poster. Manrope is a calm humanist sans that keeps paragraphs and forms friendly. All copy is Ukrainian, so Cyrillic width matters: long words (for example "ЗАЛИШИЛИСЬ", "ІНДИВІДУАЛЬНИЙ") must be fitted by size, never allowed to overflow.

### Hierarchy
- **Display** (Unbounded 900, clamp 3.4rem → 15rem, line-height 0.86, tracking -0.02em, uppercase): the hero wordmark only; split into per-letter masks for the intro.
- **Headline** (Unbounded 900, clamp 2.2rem → 7rem, line-height 0.95, uppercase): section titles ("Що ми робимо", "Моменти зі сцени"). The About headline is a notch smaller (clamp 2rem → 5.6rem, line-height 1.02) because it is a sentence.
- **Title** (Unbounded 900, clamp 1.4rem → 2.2rem, line-height 1.05, uppercase): service and plan names.
- **Body** (Manrope 400, 1rem, line-height 1.5, Muted Lilac for support copy, Stage White for primary): descriptions and notes.
- **Label** (Manrope, 0.72–0.85rem, tracking 0.2–0.35em, uppercase, Spotlight Pink): eyebrows and fact labels; small-caps style tags.
- **Button** (Unbounded 700, 0.85rem, tracking 0.08em, uppercase).

### Named Rules
**The Poster Rule.** Unbounded is for words that should be read from across a room: wordmark, section titles, card names, numbers. Never set a paragraph in it.

**The Fit-The-Word Rule.** Big words inside cards are sized from the card (container query units) and long headlines from the viewport with a `min()` cap; no long Cyrillic word may overflow at 320px.

## Layout

Wide, poster-like composition on desktop with a single centred column (max 1500px) for About, Media and Prices; the hero and the services track run edge to edge. A fluid gutter (`clamp(20px, 5vw, 72px)`; 20px on phones) frames everything.

- **Grids:** facts in 4 columns (2 below 1100px, 1 below 560px); media is a 12-column bento with two albums (7 and 5 columns) that collapses to one column below 900px; price plans use `auto-fit, minmax(240px, 1fr)`; contact details `auto-fit, minmax(220px, 1fr)`.
- **Services:** on screens ≥900px the section is pinned and vertical scroll becomes a horizontal journey; below 900px it becomes a native swipe row with scroll-snap (cards 80vw, max 380px).
- **Rhythm:** big vertical air between sections on desktop (roughly `clamp(48px, 9vh, 110px)` to `clamp(80px, 16vh, 200px)`), tightened to 40–64px on phones. Card interiors use 1.4–2rem padding.
- **Breakpoints:** 560px (facts to one column), 720px (phone layout: burger menu, smaller type, form as bottom sheet), 899/900px (services and bento switch), 1099px (facts to two columns).
- **Header:** fixed, transparent, with a dark scrim that fades in over the first 120px of scroll.

## Elevation & Depth

Depth is made of light, not black shadow. Surfaces are separated by 3% white tints, hairline borders and glows; there is no `backdrop-filter` and no `filter: blur` anywhere in the interface (both were removed for 4K scroll performance).

### Shadow Vocabulary
- **Portrait glow** (`0 0 44px rgba(242, 92, 216, 0.28), 0 18px 40px rgba(7, 3, 15, 0.5)`): the founder photo, the only element that is "lit from outside".
- **Dialog halo** (`0 0 80px rgba(122, 44, 240, 0.35), 0 30px 80px rgba(0, 0, 0, 0.6)`): the request dialog.
- **Focus bloom** (`0 0 0 4px rgba(242, 92, 216, 0.18)` with a pink border): focused form fields.
- **Backdrop nebula:** three large radial violet, pink and indigo blobs (about 24%, 12% and 16% opacity) drift slowly behind everything after the hero, with a 6% film grain over the top so dark areas never look flat.

### Named Rules
**The Lit-From-Within Rule.** Panels glow violet or pink at their edges or centres; they do not cast dark drop shadows on the page.

## Shapes

Soft and theatrical. Actions and tags are full pills (999px). Cards are generously rounded: 32px (founder card, dialog), 28px (facts, services, photo tiles), 24px (price plans), 22px (portrait, strip), 16px (form fields, strip items). Round badges (44px) hold arrows. Borders are always 1px hairlines; the founder portrait and focused fields take a pink border instead. Photo tiles reveal through a rising `clip-path` curtain with the same corner radius.

## Components

### Buttons
Character: a lit outline you fill with light. A transparent pill with a 1px Stage White border and Unbounded uppercase label (padding 1.1em 2.2em; the large variant 1.6em 3.4em). On hover a white fill rises from below with a curved top edge that flattens, and the text flips to Ink Night (0.6s, expo-out). On touch screens there is no sticky hover; the same fill plays on `:active`. Disabled: 60% opacity, progress cursor. The hero and contact buttons are "magnetic" and follow the cursor.

### Chips
Pill tags for roles and album labels: Manrope 0.72–0.8rem uppercase, tracking 0.06–0.14em, 1px hairline border, Ink Night at 35–55% fill, padding 0.45em 1em.

### Cards
- **Fact card:** 3% white fill, hairline border, 28px radius, 1.8rem padding, min height up to 330px; pink uppercase label, big Unbounded word, lilac sentence. A pink radial glow follows the cursor on hover and the border turns pink.
- **Service card:** Plum Card at 72% opacity, hairline border, 28px radius, 2rem padding; pink number, Unbounded title, lilac text. Hover fills violet at 28% and turns the border pink. Tilts in with a rotateY scrub on desktop.
- **Plan card:** 3% white fill, 24px radius; rows are hairline-separated with lilac label and white bold price.
- **Founder card:** violet to pink gradient wash, 32px radius, a portrait with brand tint and portrait glow beside an animated equalizer of 34 gradient bars.

### Inputs
Dark glass fields: 5% white fill, hairline border, 16px radius, 1rem text (never below 16px so phones do not zoom). Focus: pink border plus focus bloom. Invalid: Error Rose border and a small rose message. Select uses a custom white chevron.

### Navigation
- **Desktop:** logo in Unbounded 900, text links in uppercase Manrope with a thin underline that grows from the left on hover; language switch at the right.
- **Phone:** logo, language switch and a two-line burger that becomes an X. The menu opens as a circular reveal from the burger over a violet-and-pink glow; links are Unbounded uppercase with small pink indices and hairline dividers, followed by the pill call-to-action and the phone number.

### Photo tiles and viewer (signature)
Album tiles show a cover under a dark gradient, a chip, a title and a round arrow badge; the image drifts with parallax and a pink cursor bubble labelled "Відкрити" follows the pointer on desktop. The infinite photo strip slows on hover. The viewer is a full-screen Ink Night overlay with a contained photo, previous/next buttons, a counter, keyboard and swipe control.

### Request dialog
A centred panel on desktop, a bottom sheet on phones: violet-to-ink gradient, 32px radius, pink hairline border, dialog halo, an animated checkmark on success.

## Do's and Don'ts

### Do:
- **Do** keep surfaces Ink Night (#07030f) with light arriving as violet or pink glow; use Stage White (#f4eeff) for text.
- **Do** reserve Spotlight Pink (#f25cd8) for the one hot element in view.
- **Do** set Unbounded 900 uppercase for display, headlines and titles, and Manrope for everything read as a sentence.
- **Do** use the expo-out family `cubic-bezier(0.19, 1, 0.22, 1)` for every reveal and hover, scrub motion to scroll, and honour `prefers-reduced-motion`.
- **Do** size big words in cards with container query units and cap headline sizes with `min()` so long Ukrainian words fit at 320px.
- **Do** use pills for actions and tags, 22–32px radii for panels, and 1px hairline borders.
- **Do** test every interaction on touch: replace sticky hover with `:active`, keep tap targets at least 44px, keep form text at 16px.

### Don't:
- **Don't** build a generic template look: white cards, stock icons, a blue button, interchangeable About/Services/Reviews bands.
- **Don't** push neon: no stacked saturated gradients, no glow on everything; one light source and one accent.
- **Don't** use a cartoon or kids' style: no rounded playful fonts, no primary-colour palette.
- **Don't** go corporate-dry: no flat grey sections, no clinical white space without light.
- **Don't** use `backdrop-filter`, `filter: blur`, pure `#000`/`#fff`, or heavy black drop shadows.
- **Don't** set paragraphs in Unbounded or let a headline word overflow its container.
- **Don't** invent testimonials, ratings or numbers to fill a section (see PRODUCT.md).
