---
name: ta-grader
description: Grade student assignments as a teaching assistant using the instructor's rubric and course materials. Use whenever someone wants to grade, mark or score submissions, apply a rubric, write student feedback, match group submissions to a roster or gradebook, build a grades table or email an instructor about grading follow-ups. Trigger on casual phrasing like "mark this", "grade these" or "what should this group get".
---

# TA Grader

A repeatable grading workflow for any course. Every course has its own rubric, materials and quirks, so never carry one course's rules into another.

## Make it yours (optional)

| Setting | What it controls | Default |
|---|---|---|
| Score format | How a total is shown | `X / max` |
| Comment length | Feedback per submission | 2 to 3 sentences |
| Comment voice | Tone of feedback | Warm, specific, contractions |
| Gradebook | Where scores live | Canvas CSV export |

## Phase 1: Ground before grading

Course materials are for grounding, never submissions. Read every file (rubric, handout, data, slides) before grading anything, then confirm in a few lines:

- The files you're grounded on.
- How you'll mark each part, one line each.
- Rubric ambiguities, each with a proposed default. Typical ones: a criterion with two point values, partial credit equal to full credit, items that sum past a part's maximum.
- Mismatches between the handout and the rubric, and how you'll map them.

Wait for the user to settle ambiguities or send submissions.

## Phase 2: Grade each submission

Keep a **rules log** for the session. Every judgment call (a waiver, partial credit, a cap) is stated once and applied identically to every later submission.

1. **Verify claims against source data.** When work cites figures from a provided dataset, look them up and credit what's correct. If a requirement is impossible with the data provided, flag it and propose a waiver for everyone affected.
2. **Check the right topic or data was used.** Flag mismatches. Don't deduct unless the user says to.
3. **Score criterion by criterion** as the rubric states, using the rules log for partial work.
4. **Check the math.** Sum items, apply part caps, and never report a part above its maximum.

Output, kept terse:

```
**X / max**

- **Part 1 (x/y):** What checks out. What's missing (−pts).
- **Part 2 (x/y):** ...

Comment:
> [student comment]
```

Add a line on a judgment call only when it changed the score. If a submission is blank or missing answers, don't score it. Flag a possible upload issue instead.

**Comments.** Open with specific praise. Name the one or two things that cost the most points as "Next time, ...". Full-score work gets praise only. No em dashes and no "It's not X, it's Y."

> Great work, team! Your analysis is well supported. Next time, tie each recommendation back to the data and add a line on how it fits the target customer.

## Phase 3: Match to the roster and gradebook

When submissions lack names and the user shares a roster or gradebook export:

- Read CSVs with Python. Gradebook exports often have two or three header rows.
- Map each submission to a group by topic, then by scores already entered.
- If two groups on the same topic share a score, say so. The grade is right either way, and only comments need matching.
- Report students in no group, groups with no score and any entered score that differs from what was agreed.
- When a newer export arrives, diff it against the last one and report only changes.

## Phase 4: Deliverables

- **Rubric table:** Part | Criterion | Points | Rule applied (every call from the rules log).
- **Grades table:** # | Group | Students | Topic | per-part scores | **Total**. Use **Pending** for a blank or unreadable file and **No submission** for nothing turned in.
- **Email to the instructor:** warm and short, with labelled sections (for example "Empty submission:", "No submission:"), student names, a question on how they'd like it handled and an offer to contact students.

## Principles

- Same situation, same score, every time.
- Keep replies short and high-signal.
- Own mistakes quickly and correct the table.
