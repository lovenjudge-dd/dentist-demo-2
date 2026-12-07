# Archway Dental Studio (dentist-demo-2)

A custom dental clinic website, inspired by the structure of the "Prodent" Elementor kit but with an original design, layout and copy. It works as a plain static site (GitHub Pages / Netlify) and is built to drop into WordPress (Salient + WPBakery Raw HTML) section by section.

## What's on the homepage

| Section | Notes |
|---|---|
| Header | Sticky, mobile menu |
| Hero | Arch-shaped photo, live "Open now / Closed, opens…" chip based on opening hours |
| Treatments | Interactive list → detail panel (6 treatments, duration + starting price) |
| About | Story, aims, 4 reasons to choose the clinic |
| First visit | 3-step process |
| Before / after | Drag slider (keyboard accessible) |
| Membership | 3 yearly plans for patients without insurance |
| Dentists | 3 team members |
| Reviews | 3 patient quotes |
| FAQ | Native accordion |
| Booking | Validated appointment form + hours + contact |
| Journal | 3 blog teasers |
| Footer | CTA, links, hours, contact |

## Design

- Colours: navy `#0F2F57`, sky `#DAE7F6`, enamel `#F8FAFD`, blush pink accent `#F0A99E`, ink `#111C2B`
- Fonts: Bricolage Grotesque (headings), Instrument Sans (body), from Google Fonts
- Motif: arch shapes (the dental arch) for photos and step markers
- All classes are prefixed `aw-` so nothing clashes with a WordPress theme

## Files

```
index.html                     static site
assets/css/style.css           all styles
assets/js/main.js              tabs, slider, form, open-now chip, mobile menu
assets/images/                 put the generated photos here (see IMAGE-PROMPTS.md)
IMAGE-PROMPTS.md               ChatGPT prompts + exact file names for every photo
wordpress/archway-salient-child/   Salient child theme (enqueues fonts, CSS, JS)
wordpress/sections/            one Raw HTML snippet per section
tools/build_wp_sections.py     regenerates the snippets + syncs theme assets
```

## Images

Generate the 17 photos with the prompts in `IMAGE-PROMPTS.md`, name them exactly as listed and put them in `assets/images/`. Until then, each photo slot shows a styled placeholder.

## Preview / deploy the static site

Open `index.html` in a browser, or deploy the repo root to Netlify or GitHub Pages (Settings → Pages → Deploy from branch `main`, folder `/`).

## Move it into WordPress (Salient)

1. Add the images to `assets/images/`, then run `python3 tools/build_wp_sections.py` (refreshes `wordpress/sections/` and copies CSS/JS/images into the child theme).
2. Zip `wordpress/archway-salient-child/` and install it under Appearance → Themes (Salient must be installed as the parent). Activate the child theme.
3. Create a page, set it as the homepage, and for each file in `wordpress/sections/` (skip `01-header` and `13-footer`, see below):
   add a row → Full Width Content, padding 0 → add a **Raw HTML** element → paste the snippet.
4. Header and footer: either build them with Salient's header/footer options using the same colours, or paste the snippets into a Salient Global Section and hide Salient's default header.
5. Booking form: the included form is a front-end demo. For real submissions, replace it with Contact Form 7, WPForms or Salient's form and add the `aw-form` classes to keep the styling, or post it to Formspree.
6. Turn off Salient's own page transitions if they clash with the hero entrance animation.

Images in the snippets point to the child theme folder. If you upload them to the Media Library instead, replace the `src` paths.
