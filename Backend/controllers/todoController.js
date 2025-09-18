const todoSchema = require('../models/todoSchema')

// create Todo 
const createTodo = async (req, res) => {
    try {
        const { title } = req.body
        if (!title) {
            return res.status(400).json({ message: "Tiltle isrequired !" })
        }
        const todo = new todoSchema({ title });
        await todo.save()
        res.status(201).json(todo)
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }


}


// get all Todos

const getTodos = async (req, res) => {
    try {
        const todos = await todoSchema.find();
        res.json(todos);
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

// get Todos by id

const getTodoById = async (req, res) => {
    try {
        const todo = await todoSchema.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ message: "Todo is nont found!" })
        }
        res.json(todo)
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

// update todo

const updateTodo = async (req, res) => {
    try {
        const todo = await todoSchema.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!todo) {
            return res.status(404).json({message:"Todo is not found"})
        }
        res.json(todo)
    } catch (error) {
        return res.status(404).json({message: error.message})
    }
}

// deleteTodo

const deleteTodo = async (req,res) => {
    try {
        const deltodo = await todoSchema.findByIdAndDelete(req.params.id)
    if(!deltodo){
        return res.status(404).json({message: " todo is not found"})
    }
    res.json({message: "todo dlete"})
    } catch (error) {
        return res.status(500).json({message : error.message}) 
    }
}

module.exports = { createTodo, getTodos, getTodoById , updateTodo ,deleteTodo}