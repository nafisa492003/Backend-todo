import React, { useEffect, useState } from "react";
import axios from "axios";

const Todo_Web = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  // ✅ Fetch todos
  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/api/v1/todo/getalltodos");
    setTodos(res.data);  
  };

  // ✅ Create
  const createTodo = async (e) => {
    e.preventDefault();
    if (!title) return;
    const res = await axios.post("http://localhost:5000/api/v1/todo/createtodo", { title });
    setTodos([...todos, res.data]);
    setTitle("");
  };

  // ✅ Toggle complete
  const toggleTodo = async (id, completed) => {
    const res = await axios.put(`http://localhost:5000/api/v1/todo/updatetodo/${id}`, {
      completed: !completed,
    });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  // ✅ Start Edit
  const startEdit = (todo) => {
    setEditId(todo._id);
    setEditTitle(todo.title);
  };

  // ✅ Save Edit
  const updateTodo = async (id) => {
    const res = await axios.put(`http://localhost:5000/api/v1/todo/updatetodo/${id}`, {
      title: editTitle,
    });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
    setEditId(null); // ✅ exit edit mode
    setEditTitle("");
  };

  // ✅ Delete
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/api/v1/todo/deletetodo/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return(
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold text-center mb-6">✅ Todo App</h1>

      {/* Form */}
      <form onSubmit={createTodo} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 p-2 border rounded-lg"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg">
          Add
        </button>
      </form>

      {/* Todo List */}
      <div className="space-y-3">
        {todos.map((todo) => (
          <div
            key={todo._id}
            className="flex justify-between items-center p-3 bg-gray-100 rounded-lg"
          >
            {editId === todo._id ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="flex-1 p-2 border rounded-lg mr-2"
              />
            ) : (
              <span
                onClick={() => toggleTodo(todo._id, todo.completed)}
                className={`flex-1 cursor-pointer ${
                  todo.completed ? "line-through text-gray-500" : "text-black"
                }`}
              >
                {todo.title} {todo.completed}
              </span>
            )}

            <div className="flex gap-2">
              {editId === todo._id ? (
                <button
                  onClick={() => updateTodo(todo._id)}
                  className="bg-green-500 text-white px-3 py-1 rounded-lg"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEdit(todo)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded-lg"
                >
                  Edit
                </button>
              )}
              <button
                onClick={() => deleteTodo(todo._id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo_Web  