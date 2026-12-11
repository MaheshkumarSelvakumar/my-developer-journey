const expenses = [450, 300, 800, 1200];

function addTax(price, ratePercent) {
  return price + price * ratePercent / 100;
}

let total = 0;
for (let i = 0; i < expenses.length; i++) {
  total = total + expenses[i];
}

console.log("Total:", total);
console.log("First:", expenses[0]);
console.log("Last:", expenses[expenses.length - 1]);
console.log("With 10% tax:", addTax(total, 10));

let mostExpensive = expenses[0];
for (let i = 1; i < expenses.length; i++) {
  if (expenses[i] > mostExpensive) {
    mostExpensive = expenses[i];
  }
}

console.log("Most expensive:", mostExpensive);