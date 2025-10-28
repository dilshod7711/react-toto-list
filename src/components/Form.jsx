import React, { useEffect, useRef, useState } from "react";

const Form = () => {
  const inputRef = useRef();
  const storedTodos = JSON.parse(localStorage.getItem("todos") || "[]");
  const [todos, setTodos] = useState(storedTodos);
  const [edit, setEdit] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleSubmit(e) {
    e.preventDefault();
    const text = e.target[0].value.trim();
    if (!text) return;

    if (edit) {
      const updatedTodos = todos.map((todo) =>
        todo.id === edit ? { ...todo, text } : todo
      );
      setTodos(updatedTodos);
      setEdit(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text,
        isComplated: false,
      };
      setTodos([...todos, newTodo]);
    }

    e.target.reset();
  }

  function handleToggle(id) {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, isComplated: !todo.isComplated } : todo
    );
    setTodos(newTodos);
  }

  function handleDelete(id) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  function handleEdit(todo) {
    setEdit(todo.id);
    inputRef.current.value = todo.text;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br  p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold text-center text-gray-800 mb-5">
          📝 To-Do List
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 mb-6 border border-gray-300 rounded-lg p-2"
        >
          <input
            required
            type="text"
            placeholder="Enter a task..."
            ref={inputRef}
            className="flex-1 outline-none px-3 py-2 text-gray-700 placeholder-gray-400"
          />
          <button
            type="submit"
            className={`px-4 py-2 rounded-lg text-white font-medium transition ${
              edit
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {edit ? "Update" : "Add"}
          </button>
        </form>

        <div className="space-y-3">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex justify-between items-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition"
            >
              <p
                onClick={() => handleToggle(todo.id)}
                className={`flex-1 cursor-pointer select-none truncate mr-3 ${
                  todo.isComplated
                    ? "line-through text-gray-400"
                    : "text-gray-800 hover:text-blue-500"
                }`}
                title={todo.text}
              >
                {todo.text}
              </p>
              <div className="flex gap-3 shrink-0">
                <button
                  onClick={() => handleEdit(todo)}
                  className="text-yellow-500 hover:text-yellow-600 font-medium transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="text-red-500 hover:text-red-600 font-medium transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {todos.length === 0 && (
            <p className="text-center text-gray-400 mt-4">
              No tasks yet. Add your first one!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Form;
