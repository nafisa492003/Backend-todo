import axios from 'axios'
import { useEffect, useState } from 'react'

const Todo = () => {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [editId, setEditId] = useState(null)
  const [editTitle, setEditTitle] = useState('')

  const fetchdata = async () => {
    const res = await axios.get("http://localhost:5000/api/v1/todo/getalltodos")
    setTodos(res.data)
  }

  useEffect(() => {
    fetchdata();
  }, [])

  // create todo

  const createTodo = async (e) => {
    e.preventDefault()
    const res = await axios.post("http://localhost:5000/api/v1/todo/createtodo", { title })
    setTodos([...todos, res.data])
    setTitle('')
  }

  // toggle complete

  const toggleComplete = async (id, completed) => {
    const res = await axios.put(`http://localhost:5000/api/v1/todo/updatetodo/${id}`, { completed: !completed })
    setTodos(
      todos.map((t) => (t._id === id ? res.data : t))
    )
  }

  // start edit 
  const startEdit = (todo) => {
    setEditId(todo._id)
    setEditTitle(todo.title)
  }
  //  save edit 

  const updateTodo = async (id) => {
    const res = await axios.put(
    `http://localhost:5000/api/v1/todo/updatetodo/${id}`,
    { title: editTitle }
  );


    setTodos(todos.map((t) => (t._id === id ? res.data : t)))
    setEditId(null)
    setEditTitle('')
  }
  // delete
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/api/v1/todo/deletetodo/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  }



  return (
    <section>
      <div className='max-w-lg mx-auto rounded-lg shadow-2xl bg-slate-100  p-4 mt-40'>
        <h1 className='text-[28px] text-center font-bold text-blue-600'>Todo App</h1>
        <form onSubmit={createTodo} className='flex items-center justify-center gap-4 my-6'>
          <input
            type="text"
            placeholder='enter todo.......'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className='w-[400px] p-2 rounded-lg bg-blue-100 outline-blue-600 text-[20px] font-medium' />
          <button className='p-3 bg-blue-600 rounded-full text-[16px] text-white'>Add</button>
        </form>
        {todos.map((todo) => (
          <div
            key={todo._id}
            className='flex items-center justify-between gap-4 shadow-sm p-4 rounded-lg'>
              {editId === todo._id ? (
                <input
                value={editTitle}
                onChange={(e)=>setEditTitle(e.target.value)}
                className='p-2 w-full bg-blue-100 outline-blue-300 text-[20px] font-medium text-blue-800' type="text" name="" id="" />

              ):(
                <span
                onClick={()=>toggleComplete(todo._id , todo.completed)}
                className={`text-[20px] font-medium text-blue-950 cursor-pointer ${
                  todo.completed ? "line-through text-gray-500" : "text-black"}`}> {todo.title} {todo.completed}</span>

              )}
            <div className='flex items-center gap-3'>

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
                className='font-normal text-[18px] text-white bg-blue-700 p-2 rounded-lg'>edit</button>
              )}
              
              <button 
               onClick={() => deleteTodo(todo._id)}
              className='font-normal text-[18px] text-white bg-red-400 p-2 rounded-lg'>delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Todo