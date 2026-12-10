const bill = 1200;
const tipPercent = 20;
const people = 0;

const tip = bill * tipPercent / 100;
const total = bill + tip;
const perPerson = total / people;

console.log("Tip:", tip);
console.log("Total:", total);
console.log("Per person:", perPerson);

if (tipPercent >= 15) {
  console.log("Great tip!");
} else {
  console.log("Consider tipping more");
}