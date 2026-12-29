# Learning Log

## Day 1: How the web works
- Learnt request, response, status codes
- Git commands and their functions
- The restaurant analogy
- Got confused by 304, 4xx and 5xx differences, and confused HTML as a response
- The 304 status code was new: a hard reload gives 200, a normal refresh gives 304
- Plan: revise the mistakes and aim for 10/10

## Day 2: HTML basics
- Tags and elements
- Made a few mistakes, fixed them and learnt from them
- Used the validator to check my work and understand how HTML works

## Day 3: Links, images, lists
- Ordered and unordered lists
- Created multiple pages and linked them with the anchor tag

## Day 4: CSS basics
- Selectors, properties and values
- Contrast checker for readable colours
- Classes, text-align, margins

## Day 5: Box model
- Content, padding, border, margin
- Margin collapsing: the gap between two cards was 40 px, not 80 px

## Day 6: Flexbox
- Main and cross axis, gap, wrap, grow
- Wrap happens before shrink
- Fixed a rejected push with git pull --no-rebase (merge commit 38c45c3)

## Day 7: Revision and Week 1 project
- Revision quiz 8/8
- Built the landing page (commit 624f6a1)

## Day 8: Week 1 assessment, Part 1
- Used external references and ChatGPT, so it does not count as independent
- Closed-book retest owed

## Day 9: Variables, types, conditions
- const vs let; types (string, number, boolean); "42" is a string
- if/else and >=
- Divide by 0 gives Infinity, no error; validate inputs and throw
- toFixed returns a string
- Scoped prompts beat vague ones; AI code can add bugs (hardcoded 10)
- Scope: function variables are invisible outside the function

## Day 10: Functions, arrays, loops
- Function: parameters in, return out; return also stops the function
- Array index starts at 0; last index is length - 1
- for loop: start, check, step
- i <= length is an off-by-one bug: reads undefined, total becomes NaN
- Find-the-largest pattern; tested with max in first and last position
- Empty array: largest is undefined, needs a check

## Day 17: Prompt runs on the Snack Shop cart, 99 limit
- Stopped the mini projects; the Snack Shop is the main project
- 5 prompt runs for the cart, tested against a locked test card; Run 1 failed (no typed box, no removal at 0)
- Predicted first, then copied exact output; all predictions matched
- Caught an AI claim that the code contradicted (-0 is rejected, but the code removes the item)
- The real cart accepted 100 (Rs 6000); a prompt with the real files pasted added a 99 limit in 3 places (typed box, + button, Add to Cart); 5/5 limit tests and 6/6 locked card tests passed
- Known bug, not fixed: typing a quantity and clicking Remove at once keeps the row (likely cause: the redraw after the change event)
- Token = text the AI reads and writes; context = what the AI can see (paste the real files); hallucination = wrong information stated as true

- Day 18: branch, fix by prompt, update in place vs rebuild. A5 lost click is a layout shift.

## Day 19: Plan, Prompt, Review, Test, Pull Request. A plan needs exact messages, exact numbers and a start state for each test.

## Day 20: prompt review caught a pasted login token and a missing step; in-place row updates and a copy of the box contents.

## Day 21: a PR is a review before merge; fast-forward; git diff shows only unstaged changes.

## Day 22: route = method + path; validate the text before `Number()`; 400 vs 404; `node_modules` stays out of GitHub.

## Day 23: validate in a fixed order; the server calculates totals; rejected requests don't use IDs; broken JSON gives an HTML error before the route runs; a search for absent text proves nothing unless the text should be there.

## Day 24: error handler, 4th route, automated tests
- Error handler has four inputs (err, req, res, next) and sits below the routes; entity.parse.failed gives 400 Invalid JSON, other errors go to next(err)
- node:test starts and stops the server, so in-memory orders reset on each run
- Proved a test can fail: expected total 241 gave 4 pass, 1 fail
- RED then GREEN for GET /orders/:id: 11 of 16 failed without the route, then 16/16 twice
- Convert the ID text to a number before comparing with ===
- 400 is the client's request; 500 is a bug in the server

## Day 25: Stage 6 gate and snack tests
- Passing tests only cover what they check; the snack routes had none
- Nested describe reuses the outer server
- Negative control: price 61 gave 26 pass, 1 fail; restored 27/27

## Day 26: PostgreSQL and SQL
- Database holds tables; a table has columns and rows; primary key is a unique ID
- psql was not on PATH; used its full path
- PRIMARY KEY, NOT NULL and CHECK reject bad rows even if the API fails
- SELECT, FROM, WHERE, ORDER BY
- INTEGER rounds before the check: 0.4 became 0 and was rejected
