const title = document.querySelector("#title");
const totalText = document.querySelector(".total");
const button = document.querySelector("#add");
const nameInput = document.querySelector("#name");
const amountInput = document.querySelector("#amount");
const errorText = document.querySelector("#error");
const list = document.querySelector("#list");
let total = 0;
const expenses = [];

title.textContent = "My Expenses";

button.addEventListener("click", function () {
  const expenseName = nameInput.value.trim();
  const amountText = amountInput.value.trim();
  const amount = Number(amountText);

  if (expenseName === "" || amountText === "" || isNaN(amount) || amount <= 0) {
    errorText.textContent = "Please enter a name and an amount greater than 0.";
  } else {
    const expense = { name: expenseName, amount: amount };
    expenses.push(expense);

    const item = document.createElement("li");
    item.textContent = expense.name + ": " + expense.amount;
    list.appendChild(item);

    total = total + expense.amount;
    totalText.textContent = "Total: " + total;

    errorText.textContent = "";
    nameInput.value = "";
    amountInput.value = "";
  }
});