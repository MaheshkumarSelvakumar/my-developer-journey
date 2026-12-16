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
  snackList.appendChild(card);
});
