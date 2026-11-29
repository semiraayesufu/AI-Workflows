# ta-grader

Grade student work as a teaching assistant, consistently and fast, from the instructor's own rubric.

## Use it

Share the rubric and course materials first, then the submissions. Ask Claude "grade these" or `/ta-grader`.

## What it does

1. Reads every course file and flags rubric ambiguities, each with a proposed default, before grading anything.
2. Grades criterion by criterion, checks figures against the source data and keeps a rules log so every group is treated the same.
3. Writes one short, warm comment per submission.
4. Matches unnamed submissions to a roster or gradebook export and reports gaps.
5. Produces a rubric table, a grades table and a short email to the instructor.

## Make it yours

Optional settings in `SKILL.md`: score format, comment length and voice, and your gradebook system.
