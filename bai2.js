const express = require('express');
const app = express();
const port = 3000;

app.get('/search', (req, res) => {
  const q = req.query.q;
  if (q) {
    res.send(`Keyword: ${q}`);
  } else {
    res.send('Missing search keyword');
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
