# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Visitors of the site of a vocal school in Kharkiv, Ukraine. Confirmed audiences (all four, no single primary):

- Parents of children and teenagers choosing a teacher or an after-school class for their child.
- Adults who want to learn to sing "for themselves" (hobby, overcoming a fear of their voice, no stage plans).
- Aspiring performers who want a stage, an ensemble, studio recording, professional growth.
- Corporate and event clients looking for a show, a performance, or a recording studio.

Typical situation (inferred from the existing site, not re-confirmed): the visitor compares schools, decides whether the school is credible, and either calls or leaves a request. Phones are a first-class device, so a mobile layout is required.

## Product Purpose

Purple People is a vocal school in the centre of Kharkiv. The site presents the school, its teachers, its stage work and its prices, and turns a visitor into an enquiry. Success (inferred from the current site and the lead form, not re-confirmed) is a call or a submitted request for a free audition-consultation.

## Positioning

Four confirmed differentiators, all equally important; a neighbouring school could not truthfully claim the first one:

- The founder, Anastasia Blinkova, is a working singer who performed the official Kharkiv anthem for Euro 2012, "Welcome to Kharkiv!".
- Students perform real concerts and shows (school concerts, a boat-concert), not only lessons.
- Teachers are certified specialists with teaching experience.
- The school has a recording studio and sound-production service.

## Operating Context

- Location: Kharkiv, 2 Trinkler St., building 3, office 408 (near Derzhprom and Universytet metro stations).
- Hours on the current site: 09:00-21:00.
- Contacts: phone +380 63 849 63 49 (also Telegram/Viber/WhatsApp, as stated on the current site), email, Instagram and Facebook; exact values live in `src/lib/content.ts`.
- Pricing on the current site: single individual lesson 450 UAH, plus 4/8/12-lesson packages for individual, duet and group formats. Treat `src/lib/content.ts` as the source of truth until the CMS exists.
- Enquiries arrive through a request form (`/api/lead`) or by phone. The delivery channel for form submissions (Telegram bot or webhook) is **not yet chosen**, so submissions currently go nowhere in production.

## Capabilities and Constraints

- This is a full redesign from scratch of https://vocal-purplepeople.com.ua/. The old site is a source of facts and photos, not of design.
- Existing code: Next.js (App Router), React, TypeScript, Tailwind (installed, most styling is plain CSS), GSAP + ScrollTrigger, Lenis smooth scroll, a custom WebGL shader background. Content comes through `getContent()` in `src/lib/content.ts`.
- Intended direction (stated earlier by the user, not re-confirmed in this interview): the site should eventually be driven from the WordPress admin (headless). Working without WordPress for now is acceptable. The old site's `/wp-json/` returned 404, so REST needs enabling first.
- Languages: Ukrainian today. A Russian version (`/ru`) is linked but does not exist. Whether it is required is **undecided**.
- The user's goal for the site (stated earlier): non-standard, smoothly animated, attention-holding, explicitly not a generic "AI-looking" site.
- Performance matters: jitter was reported on a 4K monitor and fixed; motion must keep respecting `prefers-reduced-motion`.
- Terminology: the school is "Purple People", the offer is a "free audition-consultation" ("безкоштовне прослуховування-консультація"), the call to action reads "Здійснити мрію".

## Brand Commitments

- The name **Purple People** is fixed.
- Colours are explicitly **not** fixed: the current purple palette may change.
- The old site has a microphone logo mark; the file has not been provided, so no logo is used yet.
- Existing copy is Ukrainian and addresses the reader formally ("ви"). This is an observation of the current site, not a confirmed voice rule.

## Evidence on Hand

- About 67 concert photos from two albums ("Перший концерт школи", 30; "Концерт на теплоході", 37), currently hotlinked from the old site. They must be moved off it before the old site is retired.
- One founder portrait, `public/media/founder.jpg`, cropped from the YouTube clip "Анастасия Блинкова — Welcome to Kharkiv 2013". Usage rights are unconfirmed; a proper photo is wanted.
- Fact tiles and service descriptions taken from the old site (see `src/lib/content.ts`).
- Absent: video, audio samples, student testimonials, reviews, press, a logo file. **Do not invent any of these.**

## Product Principles

1. Prove it with real things: real stage, real students, real teachers, real prices. No fabricated testimonials, ratings or numbers.
2. Serve four audiences (parents, adults, performers, event clients) without making any of them feel the site is for someone else.
3. Make the next step obvious on every screen and cheap on a phone: a call or a short request form.
4. The name is fixed, the look is open: visual identity can change as long as it still reads as "Purple People".
5. Content must stay editable by the school's own staff (the WordPress plan), so structure the copy and data separately from the layout.

## Accessibility & Inclusion

No formal standard was stated. Already in place: reduced-motion support, keyboard and screen-reader handling in the menu and request form. Undecided: target standard (for example WCAG 2.2 AA) and contrast rules, since the palette may change.
