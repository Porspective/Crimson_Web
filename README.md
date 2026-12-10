# Crimson Web

The public website for Crimson Web and Porter Robertson: business services, selected work, founder background, and an employer introduction.

Production: https://crimson-web.com/

## Develop

- `npm ci`
- `npm run dev`
- `npm run build`

Dev and preview listen on `127.0.0.1` by default. For an intentional test on a trusted private network, use `npm run dev -- --host 0.0.0.0` (or the same override with `preview`), then stop the server when finished. Do not expose either server to the public internet.

GitHub Pages publishes `dist/` on pushes to `main`. Keep `public/CNAME` in place. The Sites copy uses the same validated static output and `.openai/hosting.json`.

## Design and behavior

A fresh direction inspired by the explanatory Mowday animations: locally hosted Bricolage Grotesque and DM Sans, coral/ink/blue/yellow surfaces, and a three-stage animated inquiry example. A customer message arrives, becomes an organized record, and produces a draft for human review. The example is illustrative; it does not collect data or send messages.

The example advances automatically while visible, pauses offscreen or in a background tab, respects reduced-motion preferences, and offers pause and manual step controls. Manual selection shows a completed stage for easy reading. Website projects have previous/next controls. Business and employer introductions share a compact panel. The email-draft form and free-project terms remain collapsed until requested.

The contact form opens a prefilled email draft in the visitor’s email application. It does not submit to a server or claim delivery. A direct email link and copy button are available. No analytics or tracking are installed.

## Content

The September 2026 redesign reflects the company’s current free-first service plan: agree a bounded useful deliverable, build it free, and discuss optional ongoing work separately. No hidden subscription or unverified outcome claims.

Founder facts were checked against the current company candidate ledger. Mowday is clearly described as in development. AI-assisted project work is attributed accurately. Public case studies link to existing projects and do not imply a paid engagement or client endorsement.

Do not publish private company plans, application records, account credentials, or personal addresses in this repository.

## Homepage (since 2026-12-09)

The live homepage is `public/index.html`, a single self-contained file built in the separate `crimson-web-3d` project (`site/build.py`). GitHub Pages now publishes the `public/` folder as is; there is no build step. The older React homepage (`index.html`, `src/`) is kept for reference and is no longer deployed.
