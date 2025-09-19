const express = require('express');
const morgan = require('morgan');
const app = express();
let nextID = 0;

const toDo = 
[ {
    todoItemId: 0,
    name: 'an item',
    priority: 3,
    completed: false
},
{
    todoItemId: 1,
    name: 'another item',
    priority: 2,
    completed: false
},
{
    todoItemId: 2,
    name: 'a done item',
    priority: 1,
    completed: true
}];


app.use(express.json());

// add your code here
app.get('/', (req, res) =>{
    res.json({status: 'ok'});
});
app.get('/api/TodoItems', (req, res) =>{
    res.status(200).json(toDo);
});
app.get('/api/TodoItems/:number', (req, res) =>{
    res.status(200).json(toDo.find(item => item.todoItemId == req.params.number));
});
app.post('/api/TodoItems', (req, res) =>{
    const newItem = {
        todoItemId: nextID++,
        name: req.body.name,
        priority: req.body.priority,
        completed: req.body.completed
    }
    toDo.push(newItem);
    res.status(201).json(newItem);
})
app.delete('/api/TodoItems/:number', (req, res) =>{
    res.status(200).json(toDo.find(item => item.todoItemId == req.params.number));

});
app.put('/api/TodoItems', (req, res) =>{
    const item = toDo.find(item => item.todoItemId == req.params.number);
    if (!item) {
        return res.status(404).json({ error: 'Item not found' });
    }
    if (req.body.name !== undefined) item.name = req.body.name;
    if (req.body.priority !== undefined) item.priority = req.body.priority;
    if (req.body.completed !== undefined) item.completed = req.body.completed;
    
    res.status(200).json(item);
})

module.exports = app;
