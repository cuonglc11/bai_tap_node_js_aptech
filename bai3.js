const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [
  { id: 1, name: "Nguyen Van A", age: 20 },
  { id: 2, name: "Tran Van B", age: 22 }
];

// Lấy danh sách User
app.get('/users', (req, res) => {
  res.json(users);
});

// Lấy User theo ID
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// Thêm User mới
app.post('/users', (req, res) => {
  const { name, age } = req.body;
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const newUser = { id: newId, name, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Cập nhật User
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex !== -1) {
    users[userIndex] = { 
      id, 
      name: name || users[userIndex].name, 
      age: age || users[userIndex].age 
    };
    res.json(users[userIndex]);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// Xóa User
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex !== -1) {
    const deletedUser = users.splice(userIndex, 1);
    res.json(deletedUser[0]);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
