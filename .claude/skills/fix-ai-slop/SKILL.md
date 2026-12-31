---
name: fix-ai-slop
description: Find and fix design that looks AI-generated or templated on the Apex site. Use when the user says a page "looks like AI", "looks like AI slop", "looks generic", "looks like a template", "looks fake", or asks to make a design feel real, local or human. Also use as the final check after any redesign, before showing work.
---

# Fix AI slop

AI slop is design that looks generated rather than made for this institute: it could belong to any startup. The goal is a site that feels like a real computer institute at Yari Chowk, Birendranagar, Surkhet, which students and parents can trust.

Read `PRODUCT.md` and `DESIGN.md` first. Never fix slop by inventing facts, testimonials, numbers or photos. Where a real photo is needed, leave a clearly marked placeholder and tell the user what to photograph.

## Step 1: See it

Build and serve the site, then screenshot the page at 1440px and 390px wide. Judge the screenshots, not the code.

## Step 2: Score it against the slop list

Go through every item and mark it present or absent. Note where on the page it is.

**Look and colour**
1. Dark background chosen by default rather than for a reason
2. Glowing gradients, spotlights, light beams, blurred blobs or orbs
3. Decorative stars, particles, grain or noise used as filler
4. Purple, blue-violet or neon gradients; gradient text
5. Glassmorphism: frosted, translucent panels

**Layout**
6. Centred hero with a big headline and two buttons underneath, as the default
7. Every section built the same way: heading, then a grid of bordered rounded cards
8. Same card size, same radius, same padding everywhere; no rhythm
9. Three or four equal feature boxes with an icon on top
10. Large empty areas filled with effects instead of content

**Type and words**
11. One safe sans-serif for everything, with no contrast between headings and body
12. The same link text repeated on every card ("View course →", "Learn more")
13. Vague, grand copy: "unlock your potential", "transform your future", "cutting-edge"
14. Emoji or generic icons standing in for real content

**Trust and place**
15. No sign of a real place: no building, room, signboard, street or people
16. Phone, WhatsApp and location hidden low on the page or set small
17. Nothing that could only belong to Apex in Surkhet

## Step 3: Fix, worst first

Fix the items that do the most damage first: usually 15, 2, 6 and 7. Use these replacements:

| Slop | Fix |
|---|---|
| Glow, beams, stars, blobs | Remove them. Use a solid or lightly tinted surface and let content carry the page |
| Default dark theme | A light, warm base; use the logo's red-orange as a sparing accent for actions |
| Centred hero with two buttons | A left-aligned hero with a real photo placeholder, or lead with something only Apex has, such as the Try-it demo |
| Same card grid everywhere | Vary each section: a list, a table, a split layout, a full-width band. Drop borders where spacing is enough |
| Repeated link text | Make the whole card the link, or say what is behind it ("See the Tally syllabus") |
| One flat font | Clear heading and body contrast in size and weight; consider a second typeface with more character for headings |
| Vague copy | Plain, specific sentences about what the student learns and where |
| No sense of place | Photo placeholders for the signboard, classroom and street; a real map link; "Yari Chowk, Birendranagar" written early |
| Contact hidden | Call and WhatsApp visible in the first screen on mobile, with large tap targets |

Make changes in the real source files (`src/index.css`, `src/pages/`, `src/components/`), keeping the existing structure and content. Keep `DESIGN.md` in step with any change to colours, fonts or patterns.

## Step 4: Check again

Rebuild, take new screenshots at both widths and score the slop list again. Repeat Step 3 until no high-damage items remain. Then run `npm run lint` and `npm run build`.

## Step 5: Report

Tell the user, briefly:
- Which slop items were found and which are now fixed
- Which still need something only they can supply (photos, a clean logo file, a map pin)
- The paths of the before and after screenshots
