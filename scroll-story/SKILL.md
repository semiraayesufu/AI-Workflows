---
name: scroll-story
description: Build a varied, scroll-driven data story for a website (a sticky canvas that grows from a real start figure to a real end figure while short cards tell why), and export it as a GIF for a deck. Use for scroll animations, scrollytelling, animated case-study openers or "make it a GIF for my slides".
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

### 2. Choose the form from the data

Never default to one look. Read the data first, ask what it proves, then pick the form that shows that proof best. Offer the person two or three options, each as one line ("Funnel drain: 1,000 sign-ups fall away stage by stage, and the 20% we saved stays lit"), and build the one they pick. Never use the same form twice on one page.

**A count that changes**
- **Unit crowd.** Small people or icons fill a field from the start figure to the end figure. Users, customers, members.
- **Unit regroup.** The same units split into groups, then re-sort by a second trait. Segments, cohorts, who goes where. R2D3's visual introduction to machine learning sorts homes down a decision tree this way.
- **Funnel drain.** Units fall away at each stage while the survivors stay lit. Drop-off, conversion, retention.

**A value over time**
- **Self-drawing line.** The line extends with the scroll, and a note pins to the moment each event happened. Bloomberg's "What's Really Warming the World?" adds one line per step.
- **Growing bars.** One bar per period grows in turn, with the final one in the accent colour. Cost, revenue, price.
- **Timeline with gates.** Milestones light up in order, and each gate names the proof that unlocks the next.

**A size or a comparison**
- **Scale zoom.** Open on the small, true figure, then zoom out until the larger or claimed figure fills the screen. Market sizing, a claim against reality.
- **Area to scale.** Circles or squares side by side, sized by value, with labels inside each shape.
- **Threshold cross.** A bar or line grows past a limit line, and the overshoot turns the accent colour. Payback against product life, spend against budget.

**How a number is built**
- **Waterfall.** Each driver adds or subtracts a block until the total stands. Unit economics, revenue bridges.
- **Equation build.** Each term slides in and multiplies into the answer (practitioners × price = market).

**A process or a change in approach**
- **Two-lane race.** The old way and the new way run side by side, and the new one finishes early. Time saved.
- **Before and after wipe.** One state wipes into the other as the reader scrolls. A redesign, a workflow change.
- **Axis shift.** Units drift along a spectrum between two labels ("Top-down" to "Citizen-centred").
- **Path flow.** Units travel a route through steps and take different branches. Journeys, onboarding by segment.

**A place**
- **Map fly-to.** The view moves region by region while figures stack on each place.

**A verdict built from evidence**
- **Committee scorecard, zoom in then file.** The way a strategy team walks an investment committee through a diligence. A table of the committee's questions builds row by row, with what was pitched against what was found, both drawn to the same scale, and a verdict stamp. Each question first opens as its own large chart with a different animation (a square collapsing to scale, a bar draining, reasons re-sorting, a bar running past a limit, seats lighting up then going grey), then shrinks into its row as the reader scrolls on. The call lands under the finished table. It suits any recommendation, from a pass on a deal to a go or no-go on a launch.

**The subject as the chart**
- **Draw it as the thing itself.** When the subject is physical, draw every chart as that object, but keep each scene a readable chart. For an asphalt patent, the road appears in perspective with ruts and cracks, the untested lane is a dashed outline, road life is two strips of road of different lengths, revenue is one strip of road per year, and the staged investment is three checkpoints whose gate arms lift only when the stage before succeeds. Keep plain bars where the object adds nothing, such as a price comparison.

**Keep the caption clear of the chart**
- When the chart fills the stage, pin the caption under it inside the stage and swap it per step, instead of letting cards scroll over the chart.

**Techniques from visualrambling.space**

Damar's stories at [visualrambling.space](https://visualrambling.space/) each carry a whole explanation with one device. Every one is worth borrowing.
- **Morphing units** (Image Upscaling). One fixed set of squares carries the whole story. A photo becomes a pixel grid, the grid tilts into 3D with a value on every tile, and the tiles rise into bars by intensity. For a case, the squares fill a tilted grid for the claim, dim for what is unproven, then regroup into labelled stacks for each figure.
- **Tracked object on dotted axes** (Moving Objects in 3D). A single object travels dotted x, y and z axes. A tag follows it with its live value, a dotted trail marks where it has been, and a formula chip names the rule behind the move. It suits an investment or a metric that rises, falls back and runs past a limit.
- **Contour field with a probe** (Distance Fields). Large shapes sit on a textured field whose rings show distance from each shape, and a small probe circle moves around to read values. It suits distance from a target, coverage or reach.
- **Brightness sort** (Dithering, part 1). Thousands of particles split into two groups by a threshold, then re-form the picture. It suits a cutoff that sorts a population, such as qualified against unqualified leads.
- **Threshold lines on a tilted floor** (Dithering, part 2). Parallel lines run across an isometric tile floor, and a bar slides along them as the threshold. Several thresholds at once show tiers.
- **Fly into the network** (Understanding Neural Networks). Nodes connect with weighted lines in two colours, then the camera dives into one node and shows its value tag. It suits how many inputs combine into one decision.
- **Layered stream** (Tracing the K-Pop Wave). Stacked area bands flow over time, one colour per group, under a title set in highlighted blocks. It suits share over time.
- **Ranked lists that re-sort** (the Nolan rankings). The same items move between several rankings, so a reader sees who rises and falls.

What they share is a bold flat background colour chosen for each story, one short sentence per step set as a highlighted chip, a row of tick marks for progress, and the camera moving through one continuous scene instead of cutting between charts. Use a different technique for each story on the same site.

**A reveal**
- **Assembly.** An object builds from its parts and is revealed whole at the end. An award, a product, a system.
- **Big type.** Words or numbers scale, swap and stack with no chart at all. It works well between two chart steps as a breather.

**Layout of the scroll**
- **Overlay cards.** Cards scroll over a full-screen stage. This is the template's default.
- **Side by side.** The graphic is sticky on one side and steps scroll on the other. It suits dense charts.
- **Stepper.** Buttons or taps move between steps. It suits mobile and decks, where scrolling isn't natural.
- **Full-bleed with caption chips.** The stage breaks out to the full screen width, each step is one short sentence set as a highlighted chip (text on a solid ink box), and a row of tick marks shows progress. Key figures in the chip take the accent colour as a background. This is the visualrambling.space look.

For more patterns, [visualrambling.space](https://visualrambling.space/) shows how far object constancy and camera moves can carry a story, and The Pudding's process notes on [scrollytelling with sticky elements](https://pudding.cool/process/scrollytelling-sticky/) and [six scrollytelling libraries](https://pudding.cool/process/how-to-implement-scrollytelling) are good starting points.

Keep one accent colour for "new" or "what matters" and one muted colour for the rest. Never use a row of plain dots as decoration.

### 3. Build it

- Copy `template.html`. Its scaffolding (sticky stage, scroll progress, cards, reduced motion, capture mode) works for every form above. Only the `draw` function changes: it takes progress from 0 to 1 and paints that moment. Use canvas for hundreds of units and SVG for charts with labels.
- For React or Next.js, port the script into a component with `useEffect`, keep the same classes, and import the CSS.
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
