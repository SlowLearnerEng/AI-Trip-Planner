import express from 'express';

const app = express();
const port = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.send('API Service is running');
});

app.listen(port, () => {
  console.log(`API listening at http://localhost:${port}`);
});
