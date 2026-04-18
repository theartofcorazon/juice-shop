const express = require('express');
const { exec } = require('child_process');

const app = express();
app.use(express.json());

app.get('/dangerous-eval', (req, res) => {
  const input = req.query.input;
  const result = eval(input);
  res.send(String(result));
});

app.get('/cmd', (req, res) => {
  const host = req.query.host;
  exec('ping -c 1 ' + host, (err, stdout) => {
    if (err) {
      return res.status(500).send(err.message);
    }
    res.send(stdout);
  });
});

app.post('/merge', (req, res) => {
  const target = {};
  Object.assign(target, req.body);
  res.json(target);
});

app.get('/open-redirect', (req, res) => {
  const next = req.query.next;
  res.redirect(next);
});

app.listen(3001, () => {
  console.log('Semgrep demo app listening on 3001');
});
