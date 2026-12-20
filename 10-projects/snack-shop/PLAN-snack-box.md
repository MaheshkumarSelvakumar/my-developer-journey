Day 19 — Snack Box Builder Plan
Status: Approved and locked. Implementation starts on Day 20.
Feature plan
1. The customer enters a positive whole-number budget, selects snacks and adjusts their quantities. Empty, zero, negative and decimal budgets are rejected with the message "Enter a positive whole-number budget." Lowering the budget below the current total is rejected with "Budget cannot be less than the current total." The previous valid budget remains unchanged.
2. The progress bar displays total spent, remaining budget and percentage used. The percentage is rounded to the nearest whole number but capped at 99% whenever the total is below the budget. The bar shows 100% only when the total equals the budget.
3. Reaching exactly the budget is allowed. Exceeding it by even ₹1 is rejected with "Budget exceeded." The quantity, total and progress remain unchanged.
4. The builder remains separate from the existing cart so building a box does not affect regular purchases. Each completed box is added to the cart in the existing item format: { snack: { id: "box-1", name: "Snack Box 1", price: 120, contents: [...] }, quantity: 1 }. This keeps showTotal() and removeFromCart() unchanged. The box row displays its name, contents, price and Remove button, with no quantity input, − or + buttons. The box counter starts at 1 and increases after every successful box addition. Removing a box does not reset the counter or reuse its ID. After adding a box, the builder clears its snacks and retains the valid budget. Empty boxes are rejected with "Cannot add an empty snack box to the cart."
5. Leave the existing cart quantity validation and update logic untouched. The snack box has its own validation using the existing MAX_QUANTITY constant and the following message priority:
   - Empty, negative or decimal quantity: "Enter a whole number, 0 or more."
   - Quantity above 99: "Maximum quantity allowed is 99."
   - Valid quantity exceeding the budget: "Budget exceeded."
   Invalid quantities restore the previous valid quantity without changing the total or progress. Typing 0 removes the item, while the − button cannot reduce the quantity below 1. Valid typed quantity changes update the existing row without redrawing it, preserving the Day 18 click behaviour.
Acceptance tests
All tests below are expected results, not executed results. Murukku costs ₹60 each.
1. Add snacks: Start with a ₹180 budget and an empty box. Add 2 Murukku using the + button. Expected: total ₹120, remaining ₹60, progress 67%.
2. Exact budget: Start with a ₹180 budget and 2 Murukku. Type quantity 3. Expected: total ₹180, remaining ₹0, progress 100%.
3. ₹1 over budget: Start with a ₹179 budget and 2 Murukku. Type quantity 3, then separately attempt the same increase using +. Both attempts must display "Budget exceeded." Quantity remains 2, total ₹120, remaining ₹59, progress 67%.
4. Remove by typing zero: Start with a ₹180 budget and 2 Murukku. Type quantity 0. Expected: item removed, total ₹0, remaining ₹180, progress 0%.
5. Invalid budget: Start with a ₹180 budget and 2 Murukku. Enter an empty budget, 0, -1 and 2.5 individually. Each must display "Enter a positive whole-number budget." Budget remains ₹180, total ₹120, remaining ₹60, progress 67%.
6. Lower budget below total: Start with a ₹180 budget and 2 Murukku. Change the budget to ₹119. Expected: "Budget cannot be less than the current total." Budget remains ₹180, total ₹120, remaining ₹60, progress 67%.
7. Add Box to Cart: Start with a fresh empty cart, a ₹180 budget and 2 Murukku in the builder. Click "Add Box to Cart". Expected: exactly 1 cart row displaying "Snack Box 1", Murukku × 2, fixed quantity 1 and price ₹120. Cart total ₹120. Builder contains 0 items, budget ₹180, total ₹0, remaining ₹180, progress 0%.
8. Empty box: Start with an empty cart, a ₹180 budget and an empty builder. Click "Add Box to Cart". Expected: "Cannot add an empty snack box to the cart." Cart contains 0 rows, cart total ₹0, builder total ₹0, remaining ₹180, progress 0%.
9. Validation priority: Start with a ₹180 budget and 1 Murukku. Type quantity 100 and press Enter. Expected: "Maximum quantity allowed is 99." instead of "Budget exceeded." Quantity remains 1, total ₹60, remaining ₹120, progress 33%.
10. Day 18 click regression: Start with a ₹240 budget and 1 Murukku. Type quantity 2 and immediately click + without pressing Enter. Expected: both actions succeed, final quantity 3, total ₹180, remaining ₹60, progress 75%, and no error message. No second click is required.
Day 20 prompt reminders (evaluator follow-up; not changes to the locked plan)
- showCart() must branch for box rows so ordinary snack rows retain their existing controls and behaviour. After this change, rerun the six-test card and acceptance tests 1–4 from Day 18.
- Give each completed box its own snapshot of the contents, copying the array and each entry (including nested mutable objects if any), before clearing the builder. Later builder changes must not alter a completed box.
- If test 10 fails, investigate a subtotal-induced layout shift (the Day 18 A5 issue) before blaming event logic.
No implementation, test execution or pull request has been performed as part of this plan.