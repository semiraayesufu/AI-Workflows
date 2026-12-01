# Claude Skills

A library of AI-enabled workflows that turn hours of repeat work into minutes. Built as Claude skills, each one is free to use and adapts to your settings

| Skill | What it does | You give it | You get |
|---|---|---|---|
| [deck](deck/README.md) | Builds and reviews decks with an answer-first story, action titles and sourced numbers | Your material and the audience | A deck whose titles alone tell the argument, with speaker notes |
| [editorial-design](editorial-design/README.md) | Gives pages, posters, slides and social graphics a polished editorial look | What you are making, your content and any photos | A type-led design with one accent colour, checked at real size |
| [scroll-story](scroll-story/README.md) | Builds a scroll-driven data story for a website and exports it as a GIF for slides | Real start and end figures, and what drove the change | A web animation with a text summary, plus a 16:9 GIF |
| [job-radar](job-radar/README.md) | Sets up a scheduled job search that emails you fresh roles that fit your background | Your resume, target roles, cities, schedule | A short, ranked email of roles posted in the last 7 days |
| [weekly-report](weekly-report/README.md) | Turns rough weekly notes into a one-page leadership report | A few bullet points on what you saw this week | A formatted `.docx` with a snapshot, takeaways, cited signals and recommendations |
| [cleanup](cleanup/README.md) | Tidies your computer, Google Drive and Notion in one pass | Your folder layout, once | Consistent names, filed documents, backups and a short report |

## How to use a skill

1. Download the skill's folder.
2. Add it to Claude: upload the folder (or a zip of it) in Claude's skills settings, or place it in `~/.claude/skills/` for Claude Code.
3. Read the skill's `README.md` for setup, including any **Make it yours** settings.
4. Ask Claude in plain terms, like "make me a deck" or "help me with my weekly report".

## Requirements

- **job-radar:** a Gmail connection for delivery and access to scheduled tasks.
- **cleanup:** a linked computer, plus Google Drive and Notion connections.
- **scroll-story:** Node, Playwright and ffmpeg to export the GIF.
