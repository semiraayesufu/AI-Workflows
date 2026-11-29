# Scroll story

Turns a growth story into a scroll-driven animation for a website, and exports the same story as a GIF for a slide deck.

A sticky canvas grows from a real start figure to a real end figure as the reader scrolls, while short cards explain what drove the change. It works without a framework, respects reduced motion and gives screen readers a full text summary.

## What you give it

- The start and end figures, with the unit and time span
- Three to five points on what drove the change
- Your brand colours and fonts

## What you get

- A web page or component with the scroll story
- A GIF of the story, sized for 16:9 slides

## Make it yours

Edit the tokens at the top of `template.html`: `--bg`, `--ink`, `--muted`, `--dot`, `--dot-new`, `--f-display` and `--f-body`.

## Requirements

- To export a GIF: Node, Playwright with Chromium, and ffmpeg.

## Try it

Ask Claude: "Turn my Selar onboarding results into a scroll story for my case study, and give me a GIF for my deck."
