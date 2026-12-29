# Progress

## Done
- Day 0: environment setup (VS Code, Git, Node.js), repo created
- Day 1: how the web works, score 8/10
- Day 2: HTML basics, score 8/10
- Day 3: links, images, lists, score 8/10
- Day 4: CSS basics, score 8/10
- Day 5: box model (content, padding, border, margin), score 9/10
- Day 6: flexbox (axes, gap, wrap, grow), quiz 8/10
- Day 7: revision (8/8) and Week 1 project, score 8/10
- Day 8: Week 1 assessment Part 1 done WITH external help (references, ChatGPT). Not counted as an independent score.
- Day 9: variables, types, conditions, AI code review (completed, not scored)
- Day 10: functions, arrays, loops, AI-added feature (completed, not scored)
- Day 11: objects, DOM, reading stack traces, AI-extended expense tracker (completed, not scored; quiz 5/5)
- Day 12: events, forms, preventDefault, render() from the array, delete by index, AI refactor reviewed (completed, not scored; quiz 5/5)
- Day 13: JSON, fetch, async/await, try/catch/finally, response.ok, AI-built todos loader reviewed (completed, not scored; quiz 5/5)
- Day 14: travel expense tracker built with AI, reviewed and tested; main README added (quiz 4.5/5)
- Day 15: closed-book retest, about 9/10 (box-model arithmetic missed; 6b not counted)
- Day 16: LLM basics, prompt anatomy, prompt testing, how LLMs are built (quiz 4/5; Stage 4 gate not passed)
- Day 17: Snack Shop cart prompt runs (5 versions), review of AI changes, 99 limit added and tested (5/5 limit tests, 6/6 locked card, c80e4d0 saved the working cart before the change; the 99 limit went in with db06e4b). Stage 4 gate passed with gaps (token and context answers were thin). Completed, not scored.
- Day 18: Remove bug fixed on branch fix-remove-bug, merged (5940ae5). Acceptance 4/5, six-test card 6/6. Token/context re-check 2.75/3. Completed, not scored.
- Day 19: vibe-coding workflow; snack box builder plan written and reviewed (10 tests). Understanding check 2/2. Completed, not scored.
- Day 20: snack box builder built on branch snack-box from a reviewed prompt; 22 manual checks matched; committed 213c26a, pushed, not merged. Completed, not scored.
- Day 21: PR #1 merged (126f838); prompt file committed (67e73a1); builder click-lost bug confirmed by hand; Stage 5 gate met with gaps. Completed, not scored.
- Day 22: Express route with ID validation; 10/10 curl tests matched; 56c21ee. Completed, not scored.
- Day 23: POST /orders with validation, PR #2 merged (bf05ca4); 31/31 cases and 33 requests matched; malformed-JSON bug confirmed, open. Completed, not scored.
- Day 24: malformed JSON fix (PR #3, merge 89ef703); GET /orders/:id (PR #4, merge 698e064); automated tests 16/16. Stage 6 gate not yet passed independently. Completed, not scored.
- Day 25: Stage 6 gate passed (9/9 curl, 16/16 tests; studied beforehand, Step 1 written by me from memory, self-reported; curl preparation AI-assisted). Added 11 snack route tests, PR #5 merged (ea446dd), 27/27 on main. Completed, not scored.
- Day 26: PostgreSQL 18.7 installed; snack_shop database and snacks table created (08-databases-and-apis/day-26/schema.sql); 14 counted predictions matched (9 in the lesson, 5 in Git steps); quiz 4/4 closed-book (self-reported); table prompt prepared with AI assistance. Stage 7 gate not passed. Completed, not scored.

## Resolved puzzles
- Browser caching: a normal refresh can give 304; a hard reload gives 200
- Margin collapsing: the measured gap between two cards was 40 px, not 80 px
- Six boxes fitting in a 500 px shelf: default flex-shrink squeezes them; flex-wrap makes them wrap instead
- Rejected push (fetch first): GitHub had commits my laptop lacked; fixed with git pull --no-rebase, then push (merge commit 38c45c3)
- Week 1 project: landing page committed (624f6a1)
- Divide by zero: JavaScript gives Infinity, not an error; validate inputs and throw
- NaN: undefined plus a number gives NaN, no error (off-by-one loop bug)
- Remove-after-typing bug in the Snack Shop cart: fixed (5940ae5)
- Malformed JSON returned an HTML error page: fixed Day 24, now 400 {"error":"Invalid JSON"}

## Open items
- Other body errors (for example an oversized request) may still return HTML
- Order IDs can be guessed; fix in Stage 9 before any public use
- Unicode name length untested
- Any future route that sets snack prices must reject decimals.
- Snack Shop A5 layout shift
- Box builder: click lost after typing 0 and clicking another row

## Next
- Day 27: Stage 7 continues; only when I say so