---
name: Apex Computer Institute
description: A clear, conventional institute site on near-black with the logo's red-orange
colors:
  bg: "#0c1114"
  surface: "#141b1f"
  raised: "#1d272c"
  ink: "#ffffff"
  text: "#b6c0c6"
  line: "#2b373d"
  control: "#71818a"
  action: "#cf3019"
  action-dark: "#a92511"
  link: "#ff8068"
  wordmark-top: "#2a363c"
  wordmark-bottom: "#0f1518"
  error-tint: "#2c1613"
  typing-wrong: "#5a2018"
  typing-wrong-text: "#ffc4b8"
  typing-right: "#62d3a6"
typography:
  display:
    fontFamily: "Figtree, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Figtree, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  display-small:
    fontFamily: "Figtree, sans-serif"
    fontSize: "2.375rem"
    fontWeight: 600
  glyphs:
    fontFamily: "Figtree, sans-serif"
    fontSize: "5rem"
    fontWeight: 700
  glyphs-small:
    fontFamily: "Figtree, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
  phone:
    fontFamily: "Figtree, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 600
  step:
    fontFamily: "Figtree, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
  heading-small:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
  panel-title:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
  task-text:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
  closing:
    fontFamily: "Figtree, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
  closing-small:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
  card-title:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
  lede:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
  list:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
  note:
    fontFamily: "Figtree, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  hero:
    fontFamily: "Figtree, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 600
rounded:
  poster: "4px"
  field: "8px"
  button: "10px"
  card: "12px"
  panel: "14px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.action-dark}"
---

# Design System: Apex Computer Institute

## Overview

The user chose the category standard on purpose. Keep it familiar: a visitor using a computer for the first time should never have to work out how a page behaves. Quality comes from plain words, large targets and working examples of the courses.

## Colors

The dark theme was requested by the user from a reference image.

- **Bg** is the page. **Surface** is forms and panels. **Raised** is the one step above that.
- **Ink** is headings and labels, **text** is reading copy.
- **Action** fills buttons. It is too dark for text here, so links, ticks and errors use **link**.
- Selected tabs turn white with dark text.

## Typography

Figtree throughout, self-hosted from `src/assets/fonts`. Headings are 600, card titles and buttons 700, labels 600. Keep body lines under 68 characters. Use tabular numerals for sums, prices and the phone number.

## Layout

Content is at most 1248px wide with 20px side margins on phones. Breakpoints are 1080, 820 and 560px. Below 820px the menu collapses and a Call / WhatsApp bar stays at the bottom of the screen.

## Elevation & Depth

Flat outside the home hero, where the main button has a soft red glow. Borders and lighter surfaces separate things. The open phone menu is the only other element with a shadow.

## Shapes

Fields 8px, buttons 10px, cards 12px, large panels 14px. Cards never sit inside cards.

## Components

- **Logo:** vector redraw of `src/assets/apex.jpg` in `src/components/Icons.tsx`. White lettering, as in the original.
- **Hero light:** home page only (`src/components/HeroLight.tsx`). Animated red-orange beams from the top left, a glow along the bottom edge and small stars, from the user's reference image. The light colour is the `glow` value. It stands still when the visitor asks for reduced motion.
- **Footer:** centred call to action, a very large faded APEX INSTITUTE, then link columns. The faded name is decoration and hidden from screen readers.
- **Enquiry form:** three required fields, inline errors, then WhatsApp opens with the message filled in. The Contact page adds time and question.
- **Course switcher:** tabs with one small working task per computer course.
- **Icons:** 24px line icons, 2px round stroke, from the one set in `Icons.tsx`.

## Do's and Don'ts

- Do say "call for current fees" where a fact is not confirmed.
- Do keep call, WhatsApp and directions one tap away on every page.
- Don't add stock photos of other people's classrooms. Use real photos of Apex or none.
- Don't state certificates, affiliations, results or batch sizes until PRODUCT.md records them.
