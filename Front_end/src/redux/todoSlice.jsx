import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Base URL
const API = "http://localhost:5000/api/v1/todo";

// ✅ Async actions
export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const res = await axios.get(`${API}/getalltodos`);
  return res.data;
});

export const createTodo = createAsyncThunk("todos/createTodo", async (title) => {
  const res = await axios.post(`${API}/createtodo`, { title });
  return res.data;
});

export const updateTodo = createAsyncThunk(
  "todos/updateTodo",
  async ({ id, data }) => {
    const res = await axios.put(`${API}/updatetodo/${id}`, data);
    return res.data;
  }
);

export const deleteTodo = createAsyncThunk("todos/deleteTodo", async (id) => {
  await axios.delete(`${API}/deletetodo/${id}`);
  return id;
});

// ✅ Slice
const todoSlice = createSlice({
  name: "todos",
  initialState: {
    todos: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.todos = action.payload;
        state.loading = false;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })
      // create
      .addCase(createTodo.fulfilled, (state, action) => {
        state.todos.push(action.payload);
      })
      // update
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.todos = state.todos.map((t) =>
          t._id === action.payload._id ? action.payload : t
        );
      })
      // delete
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((t) => t._id !== action.payload);
      });
  },
});

export default todoSlice.reducer;
