const express = require ("express")
const route = express.Router()
const todoroute = require('./todoRoute')

route.use("/todo" , todoroute)

module.exports = route