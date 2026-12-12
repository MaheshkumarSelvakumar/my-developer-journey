const title = document.querySelector("#title");
const totalText = document.querySelector(".total");
const form = document.querySelector("#form");
const nameInput = document.querySelector("#name");
const amountInput = document.querySelector("#amount");
const errorText = document.querySelector("#error");
const list = document.querySelector("#list");

const expenses = [];

title.textContent = "My Expenses";

function render() {
  list.innerHTML = "";
  let calculatedTotal = 0;

  for (let i = 0; i < expenses.length; i++) {
    const expense = expenses[i];

    const item = document.createElement("li");
    item.textContent = expense.name + ": " + expense.amount;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      expenses.splice(i, 1);
      render();
    });
    item.appendChild(deleteButton);

    list.appendChild(item);

    calculatedTotal = calculatedTotal + expense.amount;
  }

  totalText.textContent = "Total: " + calculatedTotal;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const expenseName = nameInput.value.trim();
  const amountText = amountInput.value.trim();
  const amount = Number(amountText);

  if (expenseName === "" || amountText === "" || !Number.isFinite(amount) || amount <= 0) {
    errorText.textContent = "Please enter a name and an amount greater than 0.";
  } else {
    const expense = { name: expenseName, amount: amount };
    expenses.push(expense);

    render();

    errorText.textContent = "";
    nameInput.value = "";
    amountInput.value = "";
  }
});

render();