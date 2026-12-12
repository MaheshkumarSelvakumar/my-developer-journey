const form = document.querySelector("#form");
const nameInput = document.querySelector("#name");
const msg = document.querySelector("#msg");

form.addEventListener("submit", function (event) {  // 1
  event.preventDefault();                           // 2
  msg.textContent = "Hello, " + nameInput.value;    // 3
});

nameInput.addEventListener("input", function (event) { // 4
  console.log(event.target.value);                      // 5
});