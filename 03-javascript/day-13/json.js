const expense = { name: "Tea", amount: 30 };   // 1 a JS object
const text = JSON.stringify(expense);          // 2 object to text
console.log(text);                             // 3
console.log(typeof text);                      // 4
const back = JSON.parse(text);                 // 5 text to object
console.log(back.amount + 5);                  // 6
console.log(JSON.parse('{"name": "Tea",}'));   // 7 note the trailing comma