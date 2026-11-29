// Export a scroll story as a GIF for a deck.
// Usage: node export-gif.js <page.html or URL> [out.gif] [--width 1600] [--height 900] [--seconds 8] [--fps 15] [--hold 2]
// Needs Playwright (Chromium) and ffmpeg. The page must expose window.setProgress(p), as template.html does.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i > -1 ? Number(args[i + 1]) : d; };
const src = args[0]; if (!src) { console.error('Give a page path or URL'); process.exit(1); }
const out = args[1] && !args[1].startsWith('--') ? args[1] : 'scroll-story.gif';
const W = opt('width', 1600), H = opt('height', 900), SEC = opt('seconds', 8), FPS = opt('fps', 15), HOLD = opt('hold', 2);
const url = /^https?:/.test(src) ? src : 'file://' + path.resolve(src);
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ss-'));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H }, colorScheme: 'light' });
  await p.goto(url + (url.includes('?') ? '&' : '?') + 'capture', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const stage = await p.$('.ss-stage, [data-capture]');
  await stage.scrollIntoViewIfNeeded();
  const n = SEC * FPS, total = n + HOLD * FPS;
  for (let i = 0; i < total; i++) {
    const prog = Math.min(1, i / n);
    await p.evaluate(v => window.setProgress(v), prog);
    await p.waitForTimeout(1000 / FPS);
    await p.screenshot({ path: path.join(dir, `f${String(i).padStart(4, '0')}.png`), clip: { x: 0, y: 0, width: W, height: H } });
  }
  await b.close();
  const scale = `fps=${FPS},scale=${Math.min(W, 1280)}:-1:flags=lanczos`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, 'f%04d.png'),
    '-vf', `${scale},split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3`, '-loop', '0', out]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`Wrote ${out} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)`);
})();
