function splitBill(bill, tipPercent, people) {
  if (!Number.isFinite(bill) || bill < 0) throw new Error("Invalid bill");
  if (!Number.isFinite(tipPercent) || tipPercent < 0) throw new Error("Invalid tip percent");
  if (!Number.isInteger(people) || people < 1) throw new Error("People must be a whole number of at least 1");

  const tip = (bill * tipPercent) / 100;
  const total = bill + tip;
  const perPerson = total / people;

  return { tip, total, perPerson };
}

const tipPercent = 20;

const { tip, total, perPerson } = splitBill(1200, tipPercent, 4);

console.log("Tip:", tip.toFixed(2));
console.log("Total:", total.toFixed(2));
console.log("Per person:", perPerson.toFixed(2));

console.log(tipPercent >= 15 ? "Great tip!" : "Consider tipping more");