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

function createBoxCartRow(item) {
  const row = document.createElement("div");
  row.className = "cart-row";
  row.dataset.snackId = item.snack.id;

  const contentsText = item.snack.contents.map(function (entry) {
    return `${entry.snack.name} × ${entry.quantity}`;
  }).join(", ");

  const text = document.createElement("span");
  text.textContent = `${item.snack.name}: ${contentsText} | Quantity: ${item.quantity} | ₹${item.snack.price}`;

  row.appendChild(text);
  row.appendChild(createButton("Remove", function () {
    removeFromCart(item.snack.id);
  }));
  return row;
}

function showCart() {
  cartList.innerHTML = ""; // clear the old cart before redrawing

  cart.forEach(function (item) {
    // Completed snack boxes have their own row: no quantity input, − or +
    if (Array.isArray(item.snack.contents)) {
      cartList.appendChild(createBoxCartRow(item));
      return;
    }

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

// ===== Snack Box Builder =====
let boxBudget = null;       // last valid budget, or null until one is set
let boxItems = [];          // each item looks like { snack: ..., quantity: 2 }
let boxCounter = 1;         // never reset, never reused
const boxRows = new Map();  // snack id -> { row, text, input }

const boxBudgetInput = document.getElementById("box-budget");
const boxSnackList = document.getElementById("box-snack-list");
const boxItemList = document.getElementById("box-items");
const boxEmpty = document.getElementById("box-empty");
const boxProgress = document.getElementById("box-progress");
const boxProgressText = document.getElementById("box-progress-text");
const boxTotalText = document.getElementById("box-total");
const boxRemainingText = document.getElementById("box-remaining");
const boxMessage = document.getElementById("box-message");

function getBoxTotal() {
  let total = 0;
  boxItems.forEach(function (item) {
    total = total + item.snack.price * item.quantity;
  });
  return total;
}

function getBoxPercent() {
  if (boxBudget === null) {
    return 0;
  }
  const total = getBoxTotal();
  if (total >= boxBudget) {
    return 100; // only when the total equals the budget
  }
  return Math.min(99, Math.round((total / boxBudget) * 100));
}

function showBoxStats() {
  const total = getBoxTotal();
  const percent = getBoxPercent();
  boxTotalText.textContent = `Total spent: ₹${total}`;
  boxRemainingText.textContent =
    boxBudget === null ? "Remaining: —" : `Remaining: ₹${boxBudget - total}`;
  boxProgress.value = percent;
  boxProgress.setAttribute("aria-valuetext", `${percent}% of budget used`);
  boxProgressText.textContent = `${percent}% used`;
}

// Returns an error message, or "" if the new quantity is allowed
function checkBoxQuantity(snack, newQuantity) {
  if (newQuantity > MAX_QUANTITY) {
    return "Maximum quantity allowed is 99.";
  }
  const existing = boxItems.find(function (entry) {
    return entry.snack.id === snack.id;
  });
  const currentCost = existing ? existing.snack.price * existing.quantity : 0;
  const newTotal = getBoxTotal() - currentCost + snack.price * newQuantity;
  if (newTotal > boxBudget) {
    return "Budget exceeded.";
  }
  return "";
}

function updateBoxRow(item) {
  const refs = boxRows.get(item.snack.id);
  refs.text.textContent = `${item.snack.name} (₹${item.snack.price}) = ₹${item.snack.price * item.quantity}`;
  refs.input.value = item.quantity;
}

function removeBoxItem(item) {
  boxItems = boxItems.filter(function (entry) {
    return entry !== item;
  });
  boxRows.get(item.snack.id).row.remove(); // remove only this row
  boxRows.delete(item.snack.id);
  boxEmpty.hidden = boxItems.length > 0;
}

function changeBoxQuantity(item, change) {
  const newQuantity = Math.max(1, item.quantity + change); // never below 1
  if (change > 0) {
    const error = checkBoxQuantity(item.snack, newQuantity);
    if (error) {
      boxMessage.textContent = error;
      return;
    }
  }
  item.quantity = newQuantity;
  updateBoxRow(item); // update in place, no redraw
  boxMessage.textContent = "";
  showBoxStats();
}

function updateBoxQuantity(item, input) {
  const text = input.value.trim();
  const quantity = Number(text);

  if (text === "" || quantity < 0 || !Number.isInteger(quantity)) {
    boxMessage.textContent = "Enter a whole number, 0 or more.";
    input.value = item.quantity;
    return;
  }

  const error = checkBoxQuantity(item.snack, quantity);
  if (error) {
    boxMessage.textContent = error;
    input.value = item.quantity;
    return;
  }

  if (quantity === 0) {
    removeBoxItem(item);
  } else {
    item.quantity = quantity;
    updateBoxRow(item); // update in place, no redraw
  }
  boxMessage.textContent = "";
  showBoxStats();
}

function createBoxRow(item) {
  const row = document.createElement("div");
  row.className = "cart-row";

  const text = document.createElement("span");
  text.className = "box-row-text";

  const input = document.createElement("input");
  input.type = "number";
  input.min = "0";
  input.max = "99";
  input.step = "1";
  input.className = "quantity-input";
  input.setAttribute("aria-label", `Box quantity of ${item.snack.name}`);
  input.addEventListener("change", function () {
    updateBoxQuantity(item, input);
  });

  row.appendChild(text);
  row.appendChild(createButton("−", function () {
    changeBoxQuantity(item, -1);
  }));
  row.appendChild(input);
  row.appendChild(createButton("+", function () {
    changeBoxQuantity(item, 1);
  }));
  boxItemList.appendChild(row);
  boxRows.set(item.snack.id, { row: row, text: text, input: input });
  updateBoxRow(item);
}

function addToBox(snack) {
  if (boxBudget === null) {
    boxMessage.textContent = "Enter a positive whole-number budget.";
    return;
  }

  const existing = boxItems.find(function (entry) {
    return entry.snack.id === snack.id;
  });
  const newQuantity = (existing ? existing.quantity : 0) + 1;

  const error = checkBoxQuantity(snack, newQuantity);
  if (error) {
    boxMessage.textContent = error;
    return;
  }

  if (existing) {
    existing.quantity = newQuantity;
    updateBoxRow(existing);
  } else {
    const item = { snack: snack, quantity: 1 };
    boxItems.push(item);
    boxEmpty.hidden = true;
    createBoxRow(item);
  }
  boxMessage.textContent = "";
  showBoxStats();
}

function addBoxToCart() {
  if (boxItems.length === 0) {
    boxMessage.textContent = "Cannot add an empty snack box to the cart.";
    return;
  }

  // Own snapshot: new array, new entry objects, copied snack objects
  const contents = boxItems.map(function (entry) {
    return { snack: { ...entry.snack }, quantity: entry.quantity };
  });
  const price = getBoxTotal(); // captured now

  cart.push({
    snack: {
      id: `box-${boxCounter}`,
      name: `Snack Box ${boxCounter}`,
      price: price,
      contents: contents
    },
    quantity: 1
  });
  boxCounter = boxCounter + 1;

  // Clear the builder but keep the valid budget
  boxItems = [];
  boxRows.clear();
  boxItemList.innerHTML = "";
  boxEmpty.hidden = false;
  boxMessage.textContent = "";
  showBoxStats();
  showCart();
}

boxBudgetInput.addEventListener("change", function () {
  const text = boxBudgetInput.value.trim();
  const budget = Number(text);

  if (text === "" || !Number.isInteger(budget) || budget <= 0) {
    boxMessage.textContent = "Enter a positive whole-number budget.";
    boxBudgetInput.value = boxBudget === null ? "" : boxBudget;
    return;
  }

  if (budget < getBoxTotal()) {
    boxMessage.textContent = "Budget cannot be less than the current total.";
    boxBudgetInput.value = boxBudget;
    return;
  }

  boxBudget = budget;
  boxMessage.textContent = "";
  showBoxStats();
});

snacks.forEach(function (snack) {
  const card = document.createElement("article");
  card.className = "snack-card";

  const name = document.createElement("h3");
  name.textContent = snack.name;

  const price = document.createElement("p");
  price.textContent = `₹${snack.price}`;

  card.appendChild(name);
  card.appendChild(price);
  card.appendChild(createButton("Add to Box", function () {
    addToBox(snack);
  }));
  boxSnackList.appendChild(card);
});

document.getElementById("box-add-to-cart").addEventListener("click", addBoxToCart);

showBoxStats();
