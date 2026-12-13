
// Question 1: Off-by-one

const prices = [120, 80, 50];

for (let i = 0; i < prices.length; i++) {
  console.log(i, prices[i]);
}

// Question 2: Empty array

const items = [];

console.log(items.length);
console.log(items[items.length - 1]);
