---
name: cleanup
description: Run a full cleanup of your computer folders, Google Drive and Notion in one pass, renaming, re-filing, deduplicating, backing up important documents and linking evidence pages. Use when someone says cleanup, /cleanup, tidy my files or organise my Drive.
---

# Cleanup

Keep your computer, Google Drive and Notion tidy, consistently named and linked together. Run every area in one pass, then report what changed.

## Make it yours (one-time setup)

Fill in this block once. The steps below read from it.

```
Leave alone:        folders that must never be touched (for example a client folder, ~/.claude, code repos)
Rules file:         optional memory or notes file whose rules override this skill
Computer layout:    numbered top-level folders, for example
                    01_Photos, 02_Resume, 03_School, 04_Projects, 05_Personal-Admin, 06_Decks
Drive layout:       numbered top-level folders, for example
                    01_Career, 02_Life-Admin, 03_Templates, 04_Decks
Decks folder:       where every slide deck you own lives (one on the computer, one in Drive)
Backup pairs:       computer folder <-> Drive folder that should match, for example
                    05_Personal-Admin <-> 02_Life-Admin
Notion pages:       databases and pages to tidy, and any tracker that links to Drive evidence
```

## Ground rules

- **Never delete without asking.** Moves and renames are fine. List deletions and wait for a yes. In Drive, use Trash, never permanent delete.
- Respect the **Leave alone** list and the **Rules file**.
- Use a task list, keep updates short and give one summary at the end.

## Naming convention

- Files: `Type_Org-or-Topic_Description.ext`, hyphens inside parts and underscores between them. Add `YYYY_` or `YYYY-MM_` when date order matters.
- Common types: `Award_`, `Offer_`, `Contract_`, `Certificate_`, `Resume_`, `Template_`, `ID_`, `Housing_`, `Tax_`, `Health_`, `Education_`, `Personal_`.
- Folders are numbered (`01_Name`) so they sort in order.
- Generic names (`IMG_1234`, `Screenshot`, `Untitled`, `Copy of`, ALL CAPS) always get renamed.

## Decks rule

Every deck you own lives in the **Decks folder**, never inside project folders. That covers `.pptx`, `.key`, Google Slides and PDFs named Deck, Pitch, Presentation or Slides. Recordings stay with their project, and decks others shared stay where they are. Moving a Drive file keeps its ID, so links still work.

## 1. Computer

1. List Desktop, Documents and Downloads.
2. File anything loose into the **Computer layout** and rename it.
3. Propose junk for deletion: Office lock files (`~$*`), `.DS_Store`, duplicates (`* 2.*`), empty folders, old installers.
4. If a move out of Downloads fails with "Operation not permitted", request delete permission once.

## 2. Google Drive

1. List the root and every folder, paging through results.
2. Move loose or misfiled items into the **Drive layout** and rename them.
3. Find duplicates by matching size plus a similar name. Keep the copy linked from Notion and propose trashing the rest.

## 3. Backups

Compare each **Backup pair**. List what's missing on each side and ask before copying.

## 4. Notion

1. Check the listed databases for clean names, complete properties and no untitled rows.
2. For any tracker, link each new or moved Drive file next to its matching item, and flag items with no proof file.
3. Fix obvious messiness (inconsistent headings, ALL CAPS, stray separators). Never change grades, dates or facts.

## Final report

- What moved and was renamed, with counts per area
- Duplicates trashed or awaiting approval
- Backups made or proposed
- New links and gaps
- Decisions needed
