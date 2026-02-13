const express = require('express');
const fs = require('fs');

const app = express();

app.get('/post', (req, res) => {
  res.send(`
    <h1>Form</h1>
    <form method="POST">
      <button>Salva</button>
    </form>
  `);
});

app.post('/post', (req, res) => {
  let data = [];
  if (fs.existsSync('post.json')) {
    data = JSON.parse(fs.readFileSync('post.json'));
  }
  data.push({ data: 'salvato' });
  fs.writeFileSync('post.json', JSON.stringify(data));
  res.send('<h1>OK!</h1><a href="/post">Indietro</a>');
});

app.listen(3000, () => console.log('Server su porta 3000'));
