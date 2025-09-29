import { useEffect, useState } from "react";
import API from "../utils/api";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const fetchTodos = async () => {
    const res = await API.get("/todo");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await API.post("/todo", { text });
    setTodos([...todos, res.data]);
    setText("");
  };

  const toggleTodo = async (id) => {
    const res = await API.put(`/todo/${id}`);
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todo/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-center">My Todos</h1>
      <form onSubmit={addTodo} className="flex mb-4">
        <input
          className="border p-2 flex-grow rounded-l"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo"
        />
        <button className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600">
          Add
        </button>
      </form>
      <ul>
        {todos.map((t) => (
          <li
            key={t._id}
            className="flex justify-between items-center p-2 border-b"
          >
            <span
              onClick={() => toggleTodo(t._id)}
              className={`cursor-pointer ${
                t.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {t.text}
            </span>
            <button
              onClick={() => deleteTodo(t._id)}
              className="text-red-500 hover:text-red-700"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
