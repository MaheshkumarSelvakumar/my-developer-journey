const API_URL = "https://api.frankfurter.dev/v2/rate/INR/USD";

// Data
const expenses = [];
let exchangeRate = 0;
let rateDate = "";
let rateStatus = "loading";

// Page elements
const form = document.querySelector("#expense-form");
const nameInput = document.querySelector("#expense-name");
const amountInput = document.querySelector("#expense-amount");
const errorMessage = document.querySelector("#error-message");
const expenseList = document.querySelector("#expense-list");
const totalInr = document.querySelector("#total-inr");
const totalUsd = document.querySelector("#total-usd");
const rateInfo = document.querySelector("#rate-info");

// Currency formatters
const inrFormat = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const usdFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function render() {
  expenseList.textContent = "";
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    const item = document.createElement("li");

    const nameText = document.createElement("span");
    nameText.className = "expense-name";
    nameText.textContent = expenses[i].name;

    const amountText = document.createElement("span");
    amountText.textContent = inrFormat.format(expenses[i].amount);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      expenses.splice(i, 1);
      render();
    });

    item.append(nameText, amountText, deleteButton);
    expenseList.append(item);

    total = total + expenses[i].amount;
  }

  totalInr.textContent = inrFormat.format(total);

  if (rateStatus === "loading") {
    totalUsd.textContent = "Loading exchange rate...";
    rateInfo.textContent = "";
  } else if (rateStatus === "error") {
    totalUsd.textContent = "USD conversion unavailable";
    rateInfo.textContent = "";
  } else {
    totalUsd.textContent = usdFormat.format(total * exchangeRate);
    rateInfo.textContent = "1 INR = " + exchangeRate + " USD (rate date: " + rateDate + ")";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const amountValue = amountInput.value.trim();
  const amount = Number(amountValue);

  if (name === "") {
    errorMessage.textContent = "Enter an expense name.";
    return;
  }

  if (amountValue === "") {
    errorMessage.textContent = "Enter an amount.";
    return;
  }

  if (!/^\d+(\.\d{1,2})?$/.test(amountValue) || !Number.isFinite(amount) || amount < 1) {
    errorMessage.textContent = "Enter an amount of at least 1 INR, with no commas and no more than 2 decimal places.";
    return;
  } 

  expenses.push({ name: name, amount: amount });
  errorMessage.textContent = "";
  form.reset();
  nameInput.focus();
  render();
});

async function fetchExchangeRate() {
  rateStatus = "loading";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }

    const data = await response.json();

    if (!Number.isFinite(data.rate)) {
      throw new Error("The response has no valid rate");
    }

    exchangeRate = data.rate;
    rateDate = data.date;
    rateStatus = "success";
    render();
  } catch (error) {
    console.error(error);
    rateStatus = "error";
    render();
  }
}

render();
fetchExchangeRate();
