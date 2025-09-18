const { Router } = require('express')
const { createTodo, getTodos, getTodoById, updateTodo, deleteTodo } = require("../../controllers/todoController")
const router = Router()

router.post('/createtodo', createTodo)
router.get('/getalltodos', getTodos)
router.get('/gettodobyid/:id' , getTodoById)
router.put('/updatetodo/:id' , updateTodo)
router.delete('/deletetodo/:id', deleteTodo)
module.exports = router