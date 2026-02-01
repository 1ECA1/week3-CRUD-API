require('dotenv').config();

const express = require('express');

const app = express();
//ody parsing middleewere
app.use(express.json());

let todos = [
    { id: 1, task: 'learn Node.js', completed: false},
    { id: 2, task: 'Build CRUD API', completed: false},
];

//Get All - Road
app.get('/todos', (req, res) => {
    res.status(200).json(todos); // send arraycas JSon
});

app.post('/todos', (req, res) => {
    const newTodo = { id: todos.length + 1, ...req.body };
    todos.push(newTodo);
    res.status(200).json(newTodo); // Echo back
})

// PATCH Update -partial
app.patch('/todos/:id', (req, res) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id));
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    Object.assign(todo, req.body); // e.g { completed: true }
    res.status(200).json(todo);
});


app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if (todos.length === initialLength)
        return res.status(404).json({erro: 'No found'});
    res.status(204).send();
});


app.use((err, req, res, next) => {
    res.status(500).json({error: 'server error!'});
});

const PORT = process.env.PORT || 3800;

app.listen(PORT, () => {
    console.log(`App is listen on Port ${PORT}`);
})