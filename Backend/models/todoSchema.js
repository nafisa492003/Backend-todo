const mongoose = require('mongoose');

const todoSchemaSchema = new mongoose.Schema({
    key: {type:String},
    title: {type:String , required: true},
    completed: { type: Boolean, default: false },
},{
    timestamps: true,
});

const TodoSchema = mongoose.model('todoSchema', todoSchemaSchema)

module.exports = TodoSchema