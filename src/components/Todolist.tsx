import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const App = () => {
  const [input, setInput] = useState("");

  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    const updatedTodos = [...todos, newTodo];

    setTodos(updatedTodos);

    localStorage.setItem(
      "todos",
      JSON.stringify(updatedTodos)
    );

    setInput("");
  };

  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter(
      (todo) => todo.id !== id
    );

    setTodos(updatedTodos);

    localStorage.setItem(
      "todos",
      JSON.stringify(updatedTodos)
    );
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            completed: !todo.completed,
          }
        : todo
    );

    setTodos(updatedTodos);

    localStorage.setItem(
      "todos",
      JSON.stringify(updatedTodos)
    );
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-5 ">
      <h1 className="text-3xl font-bold mb-5 text-center">
        Todo App ✅
      </h1>

      <div className="flex gap-2 mb-5">
        <input 
          type="text"
          placeholder="Enter Todo..."
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          className="border p-2 flex-1 rounded"
        />

        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {todos.length === 0 ? (
        <p className="text-center">
          No Todos Found
        </p>
      ) : (
        todos.map((todo) => (
          <div
            key={todo.id}
            className="flex justify-between items-center border p-3 rounded mb-2"
          >
            <span
              className={
                todo.completed
                  ? "line-through text-green-500"
                  : ""
              }
            >
              {todo.text}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  toggleTodo(todo.id)
                }
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                {todo.completed
                  ? "Undo"
                  : "Complete"}
              </button>

              <button
                onClick={() =>
                  deleteTodo(todo.id)
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default App;