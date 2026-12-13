async function loadTodo(id) {                                                         // 1
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/" + id);  // 2
  console.log(response.status, response.ok);                                          // 3
  const data = await response.json();                                                 // 4
  console.log(data);                                                                  // 5
  return data;                                                                        // 6
}

loadTodo(1);                                                                          // 7
console.log("after call");                                                            // 8