async function loadTodo(id) {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.invalid" + id);
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    const data = await response.json();
    console.log(data.title);
    return data;
  } catch (error) {
    console.log("Problem:", error.message);
    console.log("Name:", error.name);
    console.log("Cause:", error.cause);
  }
}

loadTodo(1);