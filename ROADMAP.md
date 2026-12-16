# My Developer Journey: Roadmap

Goal: become an independent full-stack developer who works well with AI, then learn to build AI models.
Stack: HTML/CSS/JavaScript, React, Node.js + Express, PostgreSQL. Python is added in Phase 2 only.
Teaching mode: concepts first; read, predict, review and prompt; minimal hand-coding. Revisit on Day 15.

## Phase 1: Full-stack development with AI-assisted coding (about 60 days in total)

Days 0-12 done. Days 13-15: see "Compressed Plan: Days 9-15" below.
Rules:
- Move on only after passing each "Done when".
- Gate-first: at the start of each stage, take its "Done when" check. If I pass it unaided, skip the rest of that stage's days.
- Day 30 and Day 45 are plan resets: planned days are compared with actual days, and the remaining stages are re-cut from my scores.
- The Day 15 closed-book retest is never compressed.
- Planned days are estimates, and repeated process mistakes cost days.

| Stage | Topic | Planned days | Done when I can |
|---|---|---|---|
| 1-2 | Web, HTML, CSS, JS, DOM, events | 0-12 (done) | explain request/response, build the tracker, explain render() |
| 3 | JSON, fetch, async, combine, closed-book retest | 13-15 (3) | show a page using real API data; pass the retest without help |
| 4 | LLM basics + prompt engineering | 16-18 (3) | explain tokens, context and hallucination; compare 5 prompts for one task |
| 5 | Vibe-coding workflow + Git branches and pull requests | 19-21 (3) | ship a feature through plan, prompt, review, test and PR; catch one AI bug |
| 6 | Node.js, Express, REST (with tests) | 22-27 (6) | build a 4-route API, test it with curl and a test file, explain its status codes |
| 7 | SQL and PostgreSQL | 28-32 (5) | write queries and joins by hand; connect the database to Express |
| 8 | React basics | 33-39 (7) | build a props-and-state app that calls my API |
| 9 | Auth, validation, security | 40-43 (4) | log in, hash passwords, keep secrets in env, explain each |
| 10 | Debugging and test review | 44-45 (2) | read a stack trace unaided; catch a regression with a test |
| 11 | First AI app: LLM API, structured output, prompt templates | 46-51 (6) | run a working app with the key server-side only and errors handled |
| 12 | RAG and embeddings (stretch, in a future project) | 52-54 (3) | answer questions from my own documents |
| 13 | Deploy, document, portfolio | 55-58 (4) | give a live URL and README with no secrets committed |

Portfolio projects: one main project, the Snack Shop (10-projects/snack-shop/), grows stage by stage from Stage 4. No new mini project per stage. RAG and the Phase 2 model are separate, later projects.

## Main project: Snack Shop (one seller, homemade snacks)

| Stage | What is added |
|---|---|
| 4 | MVP: snack list, cart, total in whole rupees, checkout form, "Order placed" |
| 5 | Snack box builder with a budget bar, through a branch and pull request |
| 6 | 4 routes: list snacks, one snack, place order, view order |
| 7 | Tables for snacks, orders and order items |
| 8 | Screens rebuilt in React |
| 9 | Owner login, order history, test payment; server calculates the total |
| 10 | Test for the cart total |
| 11 | AI shop assistant |
| 13 | Deploy and document |

Payment rule: test mode or a pretend payment only. No real money and no real card data. Verify a provider's terms and cost before using it.

## Phase 2: AI Model Development (required)

Starts after the first full-stack AI app is deployed.
Free tools first. I hand-write more of the core code.
Day counts are minimums; the "Done when" gates decide when to move on. A realistic total is 80-90 days.
Phase 2 work stays outside the Snack Shop, in its own folder.

| Stage | Topic | Est. days | Done when I can |
|---|---|---|---|
| 1 | Python | 10 | write small scripts without AI |
| 2 | Maths: vectors, probability, gradients | 8 | explain each with an example |
| 3 | Machine learning basics | 8 | train and test a simple model; explain train/test split and overfitting |
| 4 | Neural networks | 7 | explain how one learns; write a one-neuron network with gradient descent by hand, no library |
| 5 | PyTorch | 5 | write a training loop |
| 6 | Transformers and LLM training | 6 | explain attention and tokens |
| 7 | Fine-tune a small model | 6 | compare results before and after |
| 8 | Train a tiny LLM | 5 | generate text from my own model |
| 9 | Evaluate and deploy | 5 | ship it with documented limits |

Before Stage 5: verify the current free GPU options and their limits.
Finishing Phase 2 means I can train and ship a small model. It does not make me an ML engineer.

## Compressed Plan: Days 9-15 (set on Day 9)

Goal: essential web foundations in 7 days, then focus on prompt
engineering, vibe coding and full-stack AI apps.
Teaching mode: concepts first; learner reads, predicts, reviews and
prompts; minimal hand-coding. Revisit this setting on Day 15.

| Day | Focus | Build |
|---|---|---|
| 9 | Variables, types, operators, conditions (Node) | Tip splitter |
| 10 | Functions, arrays, loops | Expense summariser |
| 11 | Objects, the DOM | Page that JS changes live |
| 12 | Events, forms | Interactive tracker |
| 13 | JSON, fetch, async | Page pulling real API data |
| 14 | Combine everything | Mini-app built with AI help, then reviewed |
| 15 | Closed-book retest + CSS/JS gaps | Fixes and GitHub cleanup |
