# Projects

## Main project: Snack Shop
- Folder: 10-projects/snack-shop/
- Status: in progress (cart with 99 limit done; snack box builder merged into main through PR #1, 126f838)
- What: online shop for one seller of homemade snacks, built stage by stage (see ROADMAP.md)
- First version: snack list, cart, total, checkout form, "Order placed"
- Payments: test mode or pretend only
- Done: cart with 99 limit (db06e4b); Remove-after-typing fix (5940ae5); snack box builder with budget bar (213c26a, merged through PR #1, 126f838)
- Day 21: PR #1 merged into main (126f838).
- Known issues: A5 layout shift (a click on + can be lost when the row text grows); click-lost bug when typing 0 and immediately clicking another row (confirmed on Day 21).
- Day 21: Click-lost bug confirmed manually in the snack box builder when typing 0 and immediately clicking another row.
- Snack Shop API (07-backend-development/day-23): 4 routes, 27/27 automated tests; malformed JSON fixed (Day 24); snack routes covered (Day 25); known issues: oversized body may return HTML, order IDs guessable.

## Week 1: My Developer Journey landing page
- Folder: 02-html-css/week-1-project/ (commit 624f6a1)
- Skills: HTML structure, CSS box model, flexbox (navbar, wrapping card row), contrast, validation
- Result: navbar, intro, 7 cards (rows of 3, 3, 1 at 900 px cap), footer
- Lessons: max-width limits content width, not outer width; wrap before shrink; re-validate after every edit

## Tiny experiment: Tip splitter (Day 9)
- Folder: 03-javascript/day-09/ (tip.js, splitbill.js)
- Skills: variables, conditions, validation, reviewing AI code
- Lessons: divide by 0 gives Infinity; AI rewrites can add bugs; test them

## Tiny experiment: Expenses (Day 10)
- Folder: 03-javascript/day-10/ (expenses.js)
- Skills: functions, arrays, for loops, find-the-largest, AI-added feature
- Lessons: off-by-one gives NaN; test with data in different positions; check empty arrays