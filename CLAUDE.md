# Apex Computer Institute website

React + TypeScript + Vite, no backend. Product facts and limits are in `PRODUCT.md`; the design system is in `DESIGN.md`. Never invent fees, testimonials, photos or other facts that `PRODUCT.md` says are unconfirmed.

## Improve every prompt first

The user writes short, quick prompts, sometimes with typos. Before doing any work, rewrite the prompt into a clearer one and show it at the top of the reply, under the heading **Improved prompt**. Then do the work from the improved version.

The improved prompt fills in what the original left out:

- **Goal:** what the user wants, in one plain sentence, with typos fixed
- **Where:** which page, section or file (`/`, `/courses/`, `src/pages/Home.tsx` …)
- **Scope:** what to change, and what to leave alone
- **Must follow:** the limits that apply from `PRODUCT.md` and `DESIGN.md` (no invented facts, the logo, English only …)
- **Done when:** how the result will be checked (screenshots at both widths, the slop checklist, build and lint pass)
- **Skills:** which skills from the table below will be used, in order

Keep it short: six lines or fewer. For tiny requests (a typo, one colour), write a single improved sentence.

Then:

- If the meaning is clear, show the improved prompt and carry on straight away.
- If the prompt could mean two quite different things, or the change is large (a full redesign, deleting pages), show the improved prompt and ask the user to confirm it before starting.
- Never add work the user did not ask for. The improved prompt makes the request clearer; it does not make it bigger.

At the end of the reply, if the original prompt was missing something that would have helped, add one line: **Tip for next time:** and what to include.

## Choosing skills for each prompt

Read every prompt, work out which of the stages below it covers, and use the skills for those stages on your own. Do not ask which skill to use. Say in one line which skills you are using and why.

| If the prompt asks for… | Use |
|---|---|
| A new look, a redesign, a new page, colours, fonts, layout direction | `ui-ux-pro-max` for options, then `frontend-design:frontend-design` to keep it away from template defaults |
| Building or changing pages, sections or components | `frontend-ui-engineering` |
| Recording design decisions after a build | `impeccable` (document mode) to keep `DESIGN.md` in step |
| Button text, headings, form labels, error messages, empty states | `design:ux-copy` |
| Adding new motion, hover states, transitions, feedback | `interaction-design` |
| Motion that is janky, too much, or broken | `improve-animations` |
| "Looks like AI", "looks generic", "looks like a template", "make it feel real" | `fix-ai-slop` |
| A review: "is this good?", critique | `impeccable` (critique) and `design:design-critique` |
| Accessibility, contrast, keyboard, mobile tap targets | `design:accessibility-review` |
| A Figma link or "build this from Figma" | `figma-design-to-code` |
| Charts or numbers shown visually | `dataviz` |
| Developer specs or handoff | `design:design-handoff` |
| Tiny fixes: one colour, a typo, one line of CSS | No skill |

A prompt can cover several stages. For example, "redesign the homepage" means the look, then the build, then the review. Run them in that order.

## Rules

- Use one lead skill per stage. When two skills give conflicting advice, follow the lead skill for that stage.
- After any visual change, run `npm run build`, serve it, and screenshot the page at desktop (1440px) and mobile (390px) widths. Look at the screenshots before reporting.
- Before showing any redesign or new page, run `fix-ai-slop` as the final check. The short list below is a reminder; the skill has the full checklist and fixes.

## AI-slop signs to avoid

- Dark page with a glowing gradient or spotlight hero and decorative stars or particles
- A big centred headline with two buttons under it, as the default hero
- Every section built the same way: thin-bordered rounded cards in a grid
- The same link text ("View course →") repeated across every card
- Effects used to fill space where a real photo or real content should be
- A look that suits a tech startup rather than a local institute in Surkhet

The site should feel like a real, local place that students and parents can trust: warm, clear, easy to use on a phone, with call, WhatsApp and location easy to find.
