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