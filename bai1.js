const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Trang chủ</h1>');
});

app.get('/products', (req, res) => {
  res.send('<ul><li>Sản phẩm 1</li><li>Sản phẩm 2</li></ul>');
});

app.get('/api/products', (req, res) => {
  res.json([{ id: 1, name: 'Sản phẩm 1' }, { id: 2, name: 'Sản phẩm 2' }]);
});

app.use((req, res) => {
  res.status(404).send('<h1>404 Not Found</h1>');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
