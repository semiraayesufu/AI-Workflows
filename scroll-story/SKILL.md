---
name: scroll-story
description: Build a scroll-driven data story for a website (a sticky canvas that grows from a real start figure to a real end figure while short cards tell why), and export it as a GIF for a deck. Use for scroll animations, scrollytelling, animated case-study openers or "make it a GIF for my slides".
---

# Scroll story

A scroll story pins a canvas to the screen while the reader scrolls. A figure grows from a real starting number to a real end number, and short cards explain what drove each step. The same page exports as a GIF. One story can open a case study on a website and sit on a slide in a deck.

The pattern comes from case-study openers built for a product portfolio: Blue (500 to 50,000 users), Selar (800,000 to 1.5 million users), a race against time, a service-design shift and a trophy reveal. All share one structure.

## Files

- `template.html` is a working, framework-free story. Copy it, change `STORY` and the four colour tokens, and it runs.
- `export-gif.js` drives the story from start to finish without scrolling and writes a GIF.

## Make it yours

Set these once, at the top of `template.html` or in the site's CSS.

- **Colours.** `--bg`, `--ink`, `--muted`, `--dot` (settled figures) and `--dot-new` (new arrivals and emphasis). Give dark mode its own values.
- **Fonts.** `--f-display` for the big counter and `--f-body` for cards.
- **Units.** `perDot` sets how many people one figure stands for. Aim for 300 to 1,500 figures in total.

## Workflow

### 1. Write the story first

Get these from the person's own material, never from memory.

- **Real start and end figures,** with the unit and the time span ("500 users at launch, 50,000+ six months later").
- **Three to five cards** in the order of cause: context, problem, insight, the bet, the result driver. One idea per card, 25 words at most, one bold phrase that carries the number or the decision.
- **A final card** that states the outcome as a business result.
- **A summary** in plain prose for screen readers. It must say everything the animation shows.

Write in the person's voice. When they led the work, the cards say "I". When a team did, they say "we".

### 2. Choose the visual metaphor

The default is a crowd of small people filling a field, which fits user or customer growth. Change the mark when the subject calls for it.

- Growth in users or customers: people (default).
- Money or volume: coins or stacked bars.
- Time saved: two lanes racing, with the faster one finishing early.
- A shift in approach: figures moving along an axis from one label to another ("Top-down" to "Citizen-centred").
- An award or milestone: an object assembling from parts, revealed at the end.

Keep one accent colour for "new" and one muted colour for "settled". Never use a row of plain dots as decoration.

### 3. Build it

- Copy `template.html`. For React or Next.js, port the script into a component with `useEffect`, keep the same classes, and import the CSS.
- Keep these behaviours, as they make the pattern work:
  - The stage is `position: sticky; height: 100svh`, and the cards scroll over it in a `margin-top: -100svh` column.
  - Progress is the section's scroll position from 0 to 1. Growth eases with `p^1.6`, which lands most change late, where the story pays off.
  - The counter shows the real figure at each step, rounded to `perDot`, and the end label at 100%.
  - Animation runs only while the section is near the screen (IntersectionObserver).
  - `prefers-reduced-motion` shows the finished field with no motion.
  - The stage and cards are `aria-hidden`. The `.sr-only` summary carries the story.
  - `window.setProgress(p)` and the `?capture` mode exist for the GIF export. Keep both.
- Add a small note when the path between the real start and end is illustrative ("The start and end are real. The path between is illustrative.").

### 4. Place it on the page

On a case study, the story can open the page. Follow it with a one-line "Skip to the full case study" link and a "Read more" anchor. A reader who wants detail is never stuck scrolling.

### 5. Check it

Open it in a browser at 1440px, 768px and 390px wide.

- Cards never cover the counter or the axis.
- Text is at least 17px on mobile.
- The first and last frames show the real figures.
- Reduced motion shows the end state.
- The page has no horizontal scroll.

### 6. Export a GIF for a deck

```
node export-gif.js story.html story.gif --width 1600 --height 900 --seconds 8 --fps 15 --hold 2
```

- Needs Playwright with Chromium and ffmpeg.
- `--seconds` is the growth time, and `--hold` keeps the final frame on screen.
- Use 16:9 for slides (1600 × 900). The GIF is scaled to 1280 wide with a 128-colour palette, usually 1 to 4 MB.
- If a deck tool rejects large GIFs, lower `--fps` to 10 or `--seconds` to 6.
- For the Slides artifact type, upload the GIF as an asset and place it with `<img>` on its own slide or beside a short action title. For PowerPoint or Google Slides, insert the file.
- Open the GIF and check the first, middle and last frames before handing it over.

## Hand over

Give the person the page or component, the GIF, and one line on any figure you could not confirm.
