---
name: playbook-update
description: Refresh a public playbook website of business tools, plus a private Notion log, from your coursework folder, Notion notes and approved reader submissions. Use when someone asks to update, refresh or check their playbook site.
---

# Playbook update

A playbook site turns what you learn (in a degree, a programme or on the job) into practical tools anyone can use. A private Notion log keeps the record of your own work behind it.

## Make it yours (one-time setup)

```
Site:                where the website lives (an artifact URL or a repo with index.html)
Mirror repo:         optional local or GitHub copy to keep in sync (e.g. for GitHub Pages)
Source folder:       your coursework folder and its subfolders
Notion sources:      pages and databases with your notes and reflections
Snapshot database:   Notion database for your private record, one row per course or project
Submissions:         optional Notion database of reader submissions (New → Approved → Added, or Declined)
Confidential names:  clients, cases or deals that must never appear on the site
Playbook order:      the order playbooks appear on the home page
Design notes:        fonts, colours and layout rules the site must keep
```

## Steps

1. **Find what's new.** Read `LAST_CHECKIN` from the site. List source files modified after it, Notion pages edited after it and submissions with Status = Approved.
2. **Read the right sources.** Your own work, notes, reflections and feedback are the source. Readings are context only. From others, use Approved submissions only.
3. **Turn lessons into tools.** For each real lesson, sharpen an existing tool or add a new one. Test: could a smart professional use it cold to answer the playbook's question? If not, rewrite it or leave it out. Never copy coursework or submissions word for word. Set used submissions to Added.
4. **Edit the site data.** Typical structure:
   - Playbooks: `id, name, question, idea, use[], tools[]`.
   - Tools: `id, name, what` (one sentence), `steps[]`, optional `formula`, `read[]`, `watch`. The first step says what the tool is for. Each step says what to do and why, and explains a term the first time it appears.
   - A glossary for any business term a reader might not know.
   - Never hard-code counts in copy, and never delete a tool without asking.
5. **Update the Notion log.** One row per course, project or role, with term, type, status, playbook, a first-person key lesson and a link to the playbook. Never overwrite text you wrote yourself.
6. **Publish and check.** Set `LAST_CHECKIN` to today and republish. Check phone, tablet and desktop widths in light and dark mode for script errors and sideways scroll. Sync the mirror repo.
7. **Report** in two or three lines: site changes, Notion changes, submissions added and decisions needed.

## Rules

- **Confidentiality:** never name or describe anything on the confidential list, on the site or from a submission. Keep tools generic.
- **Voice:** second person or imperative on the site, first person in Notion. Nothing invented, no private details.
- **Design:** follow your design notes and keep the site consistent with them.
