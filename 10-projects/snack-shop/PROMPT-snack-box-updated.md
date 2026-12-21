# Day 20 — Snack Box Builder implementation prompt

You are helping me extend my beginner Indian Snack Shop project using vanilla HTML, CSS and JavaScript. The feature branch is `snack-box`. Follow the approved Day 19 plan below. Make the smallest necessary changes to the three source files. Do not redesign the shop, add libraries, change snack prices or IDs, or add unrelated features. Do not commit, push, merge or open a pull request. Do not execute the implementation; I will review the proposed changes before running them.

## Approved requirements and tests

# Day 19 — Snack Box Builder Plan

Status: Approved and locked. Implementation starts on Day 20.

## Feature plan

1. The customer enters a positive whole-number budget, selects snacks and adjusts their quantities. Empty, zero, negative and decimal budgets are rejected with the message "Enter a positive whole-number budget." Lowering the budget below the current total is rejected with "Budget cannot be less than the current total." The previous valid budget remains unchanged.
2. The progress bar displays total spent, remaining budget and percentage used. The percentage is rounded to the nearest whole number but capped at 99% whenever the total is below the budget. The bar shows 100% only when the total equals the budget.
3. Reaching exactly the budget is allowed. Exceeding it by even ₹1 is rejected with "Budget exceeded." The quantity, total and progress remain unchanged.
4. The builder remains separate from the existing cart so building a box does not affect regular purchases. Each completed box is added to the cart in the existing item format: `{ snack: { id: "box-1", name: "Snack Box 1", price: 120, contents: [{ snack: { id: 1, name: "Murukku", price: 60 }, quantity: 2 }] }, quantity: 1 }`. This keeps `showTotal()` and `removeFromCart()` unchanged. The box row displays its name, contents, price and Remove button, with no quantity input, − or + buttons. The box counter starts at 1 and increases after every successful box addition. Removing a box does not reset the counter or reuse its ID. After adding a box, the builder clears its snacks and retains the valid budget. Empty boxes are rejected with "Cannot add an empty snack box to the cart."
5. Leave the existing cart quantity validation and update logic untouched. The snack box has its own validation using the existing `MAX_QUANTITY` constant and the following message priority:
   - Empty, negative or decimal quantity: "Enter a whole number, 0 or more."
   - Quantity above 99: "Maximum quantity allowed is 99."
   - Valid quantity exceeding the budget: "Budget exceeded."

   Invalid quantities restore the previous valid quantity without changing the total or progress. Typing 0 removes the item, while the − button cannot reduce the quantity below 1. Valid typed quantity changes update the existing row without redrawing it, preserving the Day 18 click behaviour.

## Acceptance tests

All tests below are expected results, not executed results. Murukku costs ₹60 each.

1. **Add snacks:** Start with a ₹180 budget and an empty box. Click "Add to Box" for Murukku once, then click + once. Expected: total ₹120, remaining ₹60, progress 67%.
2. **Exact budget:** Start with a ₹180 budget and 2 Murukku. Type quantity 3. Expected: total ₹180, remaining ₹0, progress 100%.
3. **₹1 over budget:** Start with a ₹179 budget and 2 Murukku. Type quantity 3, then separately attempt the same increase using +. Both attempts must display "Budget exceeded." Quantity remains 2, total ₹120, remaining ₹59, progress 67%.
4. **Remove by typing zero:** Start with a ₹180 budget and 2 Murukku. Type quantity 0. Expected: item removed, total ₹0, remaining ₹180, progress 0%.
5. **Invalid budget:** Start with a ₹180 budget and 2 Murukku. Enter an empty budget, 0, -1 and 2.5 individually. Each must display "Enter a positive whole-number budget." Budget remains ₹180, total ₹120, remaining ₹60, progress 67%.
6. **Lower budget below total:** Start with a ₹180 budget and 2 Murukku. Change the budget to ₹119. Expected: "Budget cannot be less than the current total." Budget remains ₹180, total ₹120, remaining ₹60, progress 67%.
7. **Add Box to Cart:** Start with a fresh empty cart, a ₹180 budget and 2 Murukku in the builder. Click "Add Box to Cart". Expected: exactly 1 cart row displaying "Snack Box 1", Murukku × 2, fixed quantity 1 and price ₹120. Cart total ₹120. Builder contains 0 items, budget ₹180, total ₹0, remaining ₹180, progress 0%.
8. **Empty box:** Start with an empty cart, a ₹180 budget and an empty builder. Click "Add Box to Cart". Expected: "Cannot add an empty snack box to the cart." Cart contains 0 rows, cart total ₹0, builder total ₹0, remaining ₹180, progress 0%.
9. **Validation priority:** Start with a ₹180 budget and 1 Murukku. Type quantity 100 and press Enter. Expected: "Maximum quantity allowed is 99." instead of "Budget exceeded." Quantity remains 1, total ₹60, remaining ₹120, progress 33%.
10. **Day 18 click regression:** Start with a ₹240 budget and 1 Murukku. Type quantity 2 and immediately click + without pressing Enter. Expected: both actions succeed, final quantity 3, total ₹180, remaining ₹60, progress 75%, and no error message. No second click is required.

## Day 20 prompt reminders (evaluator follow-up; not changes to the locked plan)

- `showCart()` must branch for box rows so ordinary snack rows retain their existing controls and behaviour. After this change, rerun the six-test card and acceptance tests 1–4 from Day 18.
- Give each completed box its own snapshot of the contents, copying the array and each entry (including nested mutable objects if any), before clearing the builder. Later builder changes must not alter a completed box.
- If test 10 fails, investigate a subtotal-induced layout shift (the Day 18 A5 issue) before blaming event logic.

No implementation, test execution or pull request has been performed as part of this plan.

## Implementation constraints

- Add a separate builder section to `index.html` with a budget input, snack selection and quantity controls, an accessible progress indicator, total, remaining budget, feedback messages and an Add Box to Cart button. Add only necessary, scoped styles to `style.css`. Preserve the existing cart and shop layout and IDs.
- Each snack in the builder has an "Add to Box" button. It adds 1 of that snack. A row with −, a quantity box and + then appears.
- "Add to Box" follows the same rules: it shows "Budget exceeded." when the snack costs more than the remaining budget, and the 99 limit applies.
- Use the existing `snacks` array and `MAX_QUANTITY` in `script.js`. Maintain separate builder state and a monotonically increasing box counter for the current page session. Do not allow adding snacks until a valid budget has been entered; do not divide by zero or show NaN/Infinity before then. Once a valid budget exists, restore it on rejected edits. This is an implementation default for the initial state; the locked budget rules still apply.
- Keep the existing regular-cart validation and mutation functions unchanged. `showTotal()` and `removeFromCart()` must remain unchanged. `showCart()` must have an explicit branch for completed box rows. Preserve the regular-snack rendering and its handlers. A box row shows its name, snack contents, fixed quantity of 1, price and Remove button only; no quantity input or minus/plus buttons. After this change, rerun the six-test card and acceptance tests 1-4 from Day 18. Include this in the manual regression checklist; do not claim it was run.
- Before clearing the builder, create a separate contents snapshot for the completed box: a new array with a new object for each entry and a copy of its nested snack object (for example, map entries to `{ snack: { ...entry.snack }, quantity: entry.quantity }` if using the existing item shape). Do not store a reference to the mutable builder list or entries. Capture the box price at completion. Later edits to the builder must not change previously added boxes.
- Keep existing builder row controls alive on valid positive typed quantity changes. Update the subtotal, quantity, message and progress in place rather than replacing the row or redrawing the builder before a pending click completes. If acceptance test 10 fails, check for a subtotal-induced layout shift (Day 18 A5) before blaming the event logic. Avoid shifting the clicked controls when text length changes.
- Preserve all exact validation messages, their priority, and the 99% cap. Reject an invalid update without mutating the previous valid state. Clear stale errors on valid corrections. A non-empty box can be added even when it has not used the full budget.

## Required response format

1. **Plan first:** briefly explain what will change in each file, the state shape and validation order, and how you will address the two Day 19 risks. Identify `showCart()` as the highest-risk existing function being modified.
2. **Only the changed code:** give exact insertion locations and complete replacement blocks for changed functions or sections, grouped by `index.html`, `style.css` and `script.js`. Do not repeat unchanged code or use omitted-code placeholders. Make the changes copyable and explain where they belong.
3. **Expected results:** list each of the ten approved tests with its exact expected result and mark each `[Unverified]`. For Day 18 regression checks, name them only: "six-test card" and "acceptance tests 1-4". Do not list or invent their contents. Mark both as [Unverified]. Distinguish expected results from observed output. Do not claim to have run a browser, executed tests or verified the code.

## Existing source files (before implementation)

Use these supplied source snapshots as the baseline: the latest user-provided index.html and style.css and the script.js supplied below. Do not invent missing code. If the actual repository versions differ, stop and identify the difference before proposing edits.

### `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Indian Snack Shop</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Indian Snack Shop</h1>
    <p>Welcome! Take a look at our crunchy favourites.</p>
  </header>

  <main>
    <section>
      <h2>Our Snacks</h2>
      <div id="snack-list"></div>
    </section>
    <section>
      <h2>Your Cart</h2>
      <div id="cart-list"></div>
      <p id="cart-total"></p>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

### `style.css`

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #fffbea;
  color: #2b2118;
  text-align: center;
}

header {
  padding: 24px 16px;
  background-color: #7a1f1f;
  color: #ffffff;
}

main {
  max-width: 700px;
  margin: 0 auto;
  padding: 16px;
}

#snack-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.snack-card {
  width: 200px;
  padding: 16px;
  background-color: #ffffff;
  border: 2px solid #e0a526;
  border-radius: 8px;
}

@media (max-width: 480px) {
  .snack-card {
    width: 100%;
  }
}

button {
  padding: 8px 12px;
  cursor: pointer;
}

.cart-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

#cart-total {
  font-size: 20px;
  font-weight: bold;
}

.quantity-input {
  width: 70px;
  padding: 8px;
}

.error-message {
  width: 100%;
  margin: 0;
  color: #b00020;
}
```

### `script.js`

```javascript
const MAX_QUANTITY = 99;

const snacks = [
  { id: 1, name: "Murukku", price: 60 },
  { id: 2, name: "Banana chips", price: 80 },
  { id: 3, name: "Mixture", price: 70 },
  { id: 4, name: "Ribbon Pakoda", price: 65 },
  { id: 5, name: "Thattai", price: 50 },
  { id: 6, name: "Masala Peanuts", price: 40 }
];

// Find the empty container in the HTML
const snackList = document.getElementById("snack-list");

// Run this function once for each snack in the array
snacks.forEach(function (snack) {
  // Create a card
  const card = document.createElement("article");
  card.className = "snack-card";

  // Create the snack name
  const name = document.createElement("h3");
  name.textContent = snack.name;

  // Create the price
  const price = document.createElement("p");
  price.textContent = `₹${snack.price}`;

  // Put the name and price in the card, then the card on the page
  card.appendChild(name);
  card.appendChild(price);
  card.appendChild(createButton("Add to Cart", function () {
    addToCart(snack);
  }));
  snackList.appendChild(card);
});

// The cart starts empty. Each item looks like { snack: ..., quantity: 2 }
let cart = [];

const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");

function createButton(label, onClick) {
  const button = document.createElement("button");
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function showMaximumError(item) {
  const row = cartList.querySelector(
    `[data-snack-id="${item.snack.id}"]`
  );

  const input = row.querySelector(".quantity-input");
  const message = row.querySelector(".error-message");

  input.value = item.quantity;
  message.textContent = "Maximum quantity allowed is 99.";
}

function addToCart(snack) {
  const item = cart.find(function (entry) {
    return entry.snack.id === snack.id;
  });

  if (item) {
    if (item.quantity >= MAX_QUANTITY) {
      showMaximumError(item);
      return;
    }
    item.quantity = item.quantity + 1;
  } else {
    cart.push({ snack: snack, quantity: 1 });
  }
  showCart();
}

function changeQuantity(item, change) {
  if (item.quantity + change > MAX_QUANTITY) {
    showMaximumError(item);
    return;
  }
  // Never go below 1. The Remove button deletes the item.
  item.quantity = Math.max(1, item.quantity + change);
  showCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (entry) {
    return entry.snack.id !== id;
  });
  showCart();
}

function updateQuantity(item, input, message, rowText) {
  const text = input.value.trim();
  const quantity = Number(text);

  // Reject empty, negative and decimal values
  if (text === "" || quantity < 0 || !Number.isInteger(quantity)) {
    message.textContent = "Enter a whole number, 0 or more.";
    input.value = item.quantity; // put back the last valid quantity
    return; // stop here, so the cart and total don't change
  }

  if (quantity > MAX_QUANTITY) {
    showMaximumError(item);
    return;
  }

  if (quantity === 0) {
    removeFromCart(item.snack.id);
    return;
  }

  item.quantity = quantity;

  // Update the existing row instead of calling showCart(), so the
  // Remove, − and + buttons stay alive and the click can finish.
  rowText.textContent = `${item.snack.name} (₹${item.snack.price}) = ₹${item.snack.price * item.quantity}`;
  input.value = item.quantity;
  message.textContent = "";
  showTotal();
}

function showTotal() {
  let total = 0;
  cart.forEach(function (item) {
    total = total + item.snack.price * item.quantity;
  });
  cartTotal.textContent = `Total: ₹${total}`;
}

function showCart() {
  cartList.innerHTML = ""; // clear the old cart before redrawing

  cart.forEach(function (item) {
    const itemTotal = item.snack.price * item.quantity;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.dataset.snackId = item.snack.id;

    const text = document.createElement("span");
    text.textContent = `${item.snack.name} (₹${item.snack.price}) = ₹${itemTotal}`;

    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.max = "99";
    input.step = "1";
    input.value = item.quantity;
    input.className = "quantity-input";
    input.setAttribute("aria-label", `Quantity of ${item.snack.name}`);

    const message = document.createElement("p");
    message.className = "error-message";
    message.setAttribute("role", "alert");

    // "change" runs when the customer presses Enter or leaves the box
    input.addEventListener("change", function () {
      updateQuantity(item, input, message, text);
    });

    row.appendChild(text);
    row.appendChild(createButton("−", function () {
      changeQuantity(item, -1);
    }));
    row.appendChild(input);
    row.appendChild(createButton("+", function () {
      changeQuantity(item, 1);
    }));
    row.appendChild(createButton("Remove", function () {
      removeFromCart(item.snack.id);
    }));
    row.appendChild(message);
    cartList.appendChild(row);
  });

  if (cart.length === 0) {
    cartList.textContent = "Your cart is empty.";
  }
  showTotal();
}

showCart();