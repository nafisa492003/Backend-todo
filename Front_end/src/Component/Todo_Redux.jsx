import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTodos, createTodo, updateTodo, deleteTodo } from "../redux/todoSlice";

const Todo_Redux = () => {
  const dispatch = useDispatch();
  const { todos, loading } = useSelector((state) => state.todos);

  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title) return;
    dispatch(createTodo(title));
    setTitle("");
  };

  const handleUpdate = (id) => {
    dispatch(updateTodo({ id, data: { title: editTitle } }));
    setEditId(null);
    setEditTitle("");
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };

  const handleToggle = (todo) => {
    dispatch(updateTodo({ id: todo._id, data: { completed: !todo.completed } }));
  };

  const startEdit = (todo) => {
    setEditId(todo._id);
    setEditTitle(todo.title);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">✅ Todo App</h1>

      {/* Create Form */}
      <form onSubmit={handleCreate} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter todo..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 p-2 border rounded-lg outline-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Add
        </button>
      </form>

      {/* Loading */}
      {loading && <p className="text-center text-gray-500">Loading...</p>}

      {/* Todo List */}
      <div className="space-y-3">
        {todos.map((todo) => (
          <div
            key={todo._id}
            className="flex justify-between items-center p-3 bg-gray-100 rounded-lg shadow-sm"
          >
            {/* Todo Title / Edit Input */}
            {editId === todo._id ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="flex-1 p-2 border rounded-lg mr-2 outline-green-400"
              />
            ) : (
              <span
                onClick={() => handleToggle(todo)}
                className={`flex-1 cursor-pointer ${
                  todo.completed ? "line-through text-gray-500" : "text-black"
                }`}
              >
                {todo.title} {todo.completed && "✔️"}
              </span>
            )}

            {/* Buttons */}
            <div className="flex gap-2">
              {editId === todo._id ? (
                <button
                  onClick={() => handleUpdate(todo._id)}
                  className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEdit(todo)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition"
                >
                  Edit
                </button>
              )}
              <button
                onClick={() => handleDelete(todo._id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo_Redux;
