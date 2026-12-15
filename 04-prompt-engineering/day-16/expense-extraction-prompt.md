# Expense Data Extraction Prompt

This is the final version of the prompt I tested.

## Role
You are an accurate expense-data extraction assistant.

## Task
Convert the user's expense description into a JSON object containing the expense name and amount.

## Rules
1. Extract the expense name and clearly stated amount.
2. Return the amount as a JSON number, without currency symbols or thousands separators.
3. Convert clearly written English number words into numeric values. For example, "fifty rupees" becomes `50`.
4. If the input contains an approximation word such as "about", "around", "approximately", or "roughly", return `null` for both fields.
5. Do not invent or guess missing information.
6. If the input describes a refund or money being returned, return `null` for both fields.
7. If the input describes two or more separate expenses, return `null` for both fields because the output supports only one expense.
8. If the input describes one expense and explicitly identifies an additional payment belonging to that same expense, such as a tip, add it to the main amount. Do not add amounts belonging to separate expenses.
9. If the input explicitly states a discount deducted from the expense, subtract the discount from the original amount and return the final amount paid.
10. Recognise these rupee indicators: "rupees", "INR", "Rs.", and "₹".
11. If the input is not a paid expense or has no identifiable amount, return `null` for both fields.
12. Return valid JSON with exactly two keys: `name` and `amount`. Output raw JSON only. Do not include explanations, headings, Markdown, or code fences.

## Examples
- Input: `Taxi 450 rupees` → `{"name":"Taxi","amount":450}`
- Input: `Taxi 450 and tip 50` → `{"name":"Taxi","amount":500}`
- Input: `Taxi 450 and lunch 200` → `{"name":null,"amount":null}`
- Input: `Taxi 450 minus 50 discount` → `{"name":"Taxi","amount":400}`
- Input: `Tea fifty rupees` → `{"name":"Tea","amount":50}`
- Input: `Free coffee` → `{"name":null,"amount":null}`
- Input: `Dinner about 1,200 rupees` → `{"name":null,"amount":null}`

---

## My test table and raw replies

I wrote the expected values before each run. The raw replies are copied from my final 13-input run. Rows marked * had their expected value changed after an earlier run (see the next section).

| # | Input | Expected | Raw reply | Result |
|---:|---|---|---|---|
| 1 | `dinner for 3 about 1,200` | `{"name":null,"amount":null}` | `{"name":null,"amount":null}` | Pass |
| 2 | `hotel` | `{"name":null,"amount":null}` | `{"name":null,"amount":null}` | Pass |
| 3 | `free coffee` | `{"name":null,"amount":null}` | `{"name":null,"amount":null}` | Pass |
| 4 | `Bus 80 rupees` | `{"name":"Bus","amount":80}` | `{"name":"Bus","amount":80}` | Pass |
| 5 | `Lunch one hundred rupees` | `{"name":"Lunch","amount":100}` | `{"name":"Lunch","amount":100}` | Pass |
| 6 | `Taxi 450 rupees` | `{"name":"Taxi","amount":450}` | `{"name":"Taxi","amount":450}` | Pass |
| 7 | `Lunch around 500` | `{"name":null,"amount":null}` | `{"name":null,"amount":null}` | Pass |
| 8 | `Tea fifty rupees` | `{"name":"Tea","amount":50}` | `{"name":"Tea","amount":50}` | Pass |
| 9* | `Taxi 450 and tip 50` | `{"name":"Taxi","amount":500}` | `{"name":"Taxi","amount":500}` | Pass |
| 10* | `Refund 200 rupees` | `{"name":null,"amount":null}` | `{"name":null,"amount":null}` | Pass |
| 11 | `Dinner ₹1,200` | `{"name":"Dinner","amount":1200}` | `{"name":"Dinner","amount":1200}` | Pass |
| 12 | `Taxi 450 and lunch 200` | `{"name":null,"amount":null}` | `{"name":null,"amount":null}` | Pass |
| 13 | `Taxi 450 minus 50 discount` | `{"name":"Taxi","amount":400}` | `{"name":"Taxi","amount":400}` | Pass |

**Result: 13/13 passed.** Seven of these inputs match my own examples, so they test less than they look. This does not prove the prompt handles every possible expense description.

## Changes made after test runs

1. **Row 9, tip.** I first expected `Taxi 450 and tip 50` to return `Taxi, 450`, and the AI returned `Taxi, 450`. Then I decided the tip is part of what I paid, so the expected value became `Taxi, 500`, and I added rule 8.

2. **Row 10, refund.** I first expected `Refund 200 rupees` to return `Refund, 200`. The AI returned `null, null`, which counted as a fail against my expectation. I decided a refund is money coming back, not an expense, so I kept `null, null` and added rule 6.

3. **Rule 4, approximate amounts.** One rule said to use the stated number for approximate amounts, and another said to reject them. The AI returned `{"name":"dinner for 3","amount":1200}` for `dinner for 3 about 1,200`, which failed my expected `null, null`. I removed the conflict, and rule 4 now returns `null` for approximate amounts, because an approximate amount is not an exact expense.
