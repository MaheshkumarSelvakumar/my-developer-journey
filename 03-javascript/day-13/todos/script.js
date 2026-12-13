const url = "https://jsonplaceholder.typicode.com/todos?_limit=5";

// The single source of truth: the page shows whatever is in this array.
// We use let because we replace the whole array later.
let todos = [];

const loadButton = document.querySelector("#load");
const statusText = document.querySelector("#status");
const list = document.querySelector("#list");

function render() {
  // Clear the old list first
  list.innerHTML = "";

  // Make one <li> for each todo
  for (let i = 0; i < todos.length; i++) {
    const item = document.createElement("li");
    item.textContent = todos[i].title;
    list.appendChild(item);
  }
}

async function loadTodos() {
  console.log("request started");
  loadButton.disabled = true;
  statusText.textContent = "Loading...";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }

    todos = await response.json();
    render();
    statusText.textContent = "Loaded " + todos.length + " todos successfully.";
  } catch (error) {
    todos = [];
    render();
    statusText.textContent = "Could not load todos: " + error.message;
  } finally {
    loadButton.disabled = false;
  }
}

loadButton.addEventListener("click", loadTodos);
