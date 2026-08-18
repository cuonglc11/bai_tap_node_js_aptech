const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let todos = [
  { id: 1, title: "Học Node.js", completed: false },
  { id: 2, title: "Làm bài tập", completed: true }
];

// Lấy danh sách Todo
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Lấy Todo theo ID
app.get('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (todo) {
    res.json(todo);
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
});

// Thêm Todo mới
app.post('/todos', (req, res) => {
  const { title, completed } = req.body;
  const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
  const newTodo = { id: newId, title, completed: completed !== undefined ? completed : false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Cập nhật Todo
app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, completed } = req.body;
  const todoIndex = todos.findIndex(t => t.id === id);
  
  if (todoIndex !== -1) {
    todos[todoIndex] = { 
      id, 
      title: title || todos[todoIndex].title, 
      completed: completed !== undefined ? completed : todos[todoIndex].completed 
    };
    res.json(todos[todoIndex]);
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
});

// Xóa Todo
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todoIndex = todos.findIndex(t => t.id === id);
  
  if (todoIndex !== -1) {
    const deletedTodo = todos.splice(todoIndex, 1);
    res.json(deletedTodo[0]);
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
