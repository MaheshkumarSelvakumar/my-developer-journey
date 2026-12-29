# Weak Areas

| Topic | What went wrong | Status |
|---|---|---|
| Independent work | Week 1 assessment Part 1 done with external help | Resolved Day 15, closed-book retest done |
| HTTP status families | Treated 404 as a server fault; 4xx vs 5xx | Passed Day 7 |
| Response vs HTML | HTML is only the body of a response | Passed Day 7 |
| Browser caching (304) | Disable-cache test did not give 200 at first | Resolved: hard reload gives 200; normal refresh gives 304 |
| Inline vs block nesting | Inline elements go inside block elements | Passed Day 7 |
| 404 vs 400 | 404 is not automatically a frontend issue; 400 means the server could not understand the request | Passed Day 7 |
| Alt text | Empty alt means decorative; describe the image | Passed Day 7 |
| CSS terms | Declaration block; content-box vs border-box; 58 px is content plus padding, not content height | Passed Day 7 |
| Color contrast | Aim for 4.5:1 or better; copy ratios exactly from the checker | Passed Day 7 |
| Review before commit | Send files for review before committing | Followed on Days 6 and 7; keep doing it |
| Validator habit | Run it before fixing and report the result | Followed on Day 7; re-run after every edit |
| Answering every part of a question | Skipped confirmation questions three times in the project | Open (recurred 3x on Day 11) Day 12: skipped address bar in task 4; Day 13: omitted list and button observations, and the pasted files; Day 14: skipped P7 and P8; open | 
| Predictions vs observations | Reported predictions as observations until asked again | Open; top priority. Day 9 predict-then-run tasks test this; "it should match" on Day 11; Day 12: observed block copied from prediction (render order test); Day 13: observed block matched my prediction word for word (fetch-safe test); the retest with exact output passed; Day 14: first output relabelled, later raw; Day 16: rewrote an expected value after seeing the result (refund row); Day 17: predictions recorded first and exact output pasted, all matched; held on Day 18, with one miss: the first Git step had no prediction; Day 20 with one miss, the untracked-files prediction; Day 23 held, with one miss (Test 4 skipped in Session 1, disclosed and re-run); Open |
| Container vs item properties | Wrong element three times on Day 6; hedged ".intro flex item / block" in the project plan | Passed Day 15 |
| Naming errors | Gave the fix but not the diagnosis | Open; improved on Day 7 revision |
| Content typos | Capitalisation and proofreading ("mail axis" for "main axis") | Open |
| Inventing errors | Claimed a missing brace that was present | Passed Day 15 |
| Axis rule | Guessed layouts from property names instead of direction, then main axis, then property | Passed Day 15 |
| Debugging checklists | Answered "yes" to checks I had not done (hard refresh) | Open |
| Wrap vs shrink | Used flex-shrink to reason about a wrapping container | Open; wrap happens before shrink; Day 14: wrong once, correct after correction; open |
| max-width vs outer width | Expected max-width to cap the outer width; it caps the content width | Open |
| Reporting file changes | Changed reviewed files without saying so | Open |
| String vs number | Said "42" is a number | Passed Day 11 quiz |
| Precise bug diagnosis | Said "compares only the numbers" instead of "hardcoded literal instead of variable" | Open |
| Trusting AI rewrites | Prompt 1 rewrite added a bug that looked fine | Open; always test AI code |
| Off-by-one errors | Predicted undefined, got NaN; did not name the bug | Improved Day 11 (diagnosed correctly); Passed Day 15 |
| Empty-input edge cases | Predicted 0 for the largest of an empty array (it is undefined) | Open |
| Reviewing AI code | Said time saved instead of explaining what the code does | Open; explain the code itself; Day 11: explained what, not why (isNaN, ||) Improved Day 12-13: explains why (try/catch/finally) Day 16: accepted an AI quiz grade without checking it; check marks against the source; Day 17: checked the 99 limit in the code and caught the AI's -0 claim; keep doing it |
| Exact values | Described [].length instead of giving 0 | Open |
| Reading errors | Copied only the bottom of the stack trace; read TYPE → NAME → LINE:COL | Improved Day 11 |
| Following the stated order | Ran the AI's code before the prompt was approved; sent the whole prompt when only the changed lines were asked for; Day 13: followed prompt then review then run; keep it | Open |
| Per-pass loop variable | Said each button remembers its i but not why (let makes a fresh i on every pass) | Open; Day 14: missed closure at first, correct in quiz; retest Day 15 |
| Form default behaviour | Guessed ?name=Asha for an input with no name attribute | Passed Day 12 retest (observed ?) |
| Single source of truth | Explained it with the tracker | Passed Day 12 (Q5) |
| Exact test steps | Double-click test: clicked 10 times, not 2; reported Network rows, not the console lines requested | Day 15: assumed existing data; open |
| Typing values exactly | Used .invalid1 instead of .invalid | Passed Day 15 |
| Pass: JSON and fetch basics | Trailing comma, stringify/parse, response.ok vs rejection | Passed Day 13 (quiz 5/5) |
| box model arithmetic || padding counted as 20 per side; open |
| values not in the data || use only numbers I can point to; open |
| documentation accuracy || Day 16: portfolio file claimed things the tests didn't show; copy the tested prompt and raw replies, then reread |
| inventing errors || Day 16: named a gap in my Day 14 prompt that was already covered; check the text first |
| Testing on the real page | Day 17: the first regression run was automated with the files embedded; test on the real index.html from a blank page | Open; probe repeated on the real page |
| Prompts with placeholders | Day 17: sent a prompt that still said "[Paste the file here]"; the AI only sees what is pasted | Open; reread the prompt for placeholders before sending |
| Rules not on the test card | Day 17: the max of 99 was my rule but was not on the locked card, so the cart accepted 100 | Fixed Day 17; put every rule on the card and test the boundary |
| Token and context answers | Day 17: gate answers were correct but thin (no limit on size, no paste-the-files rule) | Passed Day 18 |
| Layout shift loses a click | Day 18: A5, clicking + after typing 99 lost the click because the subtotal text grew and moved the buttons; Day 21: also in the box builder (type 0, click another row). | Open; fixed-width subtotal later |
| Pasting a whole web page into a prompt || Open |
| Searches that prove nothing | Day 23: a privacy check returned 0 matches on a file that held no stack trace | Open; also search for expected content |
| Pushing before approval | Day 24: pushed the fix branch when told not yet | Open |
| Counting unpredicted results as matched | Day 24: marked add, commit and push as matched with only git status predicted; curl predictions not pasted before results | Open |
| Gate done with help | Day 24: Stage 6 curl commands and predictions prepared with ChatGPT | Resolved Day 25 (self-reported) |
| Predictions sent with results | Day 25: commit, push and merge predictions arrived with the output; Day 26: psql, service and git status predictions arrived with results three times (not counted) | Open; send prediction first |
