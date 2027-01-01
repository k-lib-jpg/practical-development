import express from 'express';

const app = express();
const PORT = 8888;

// webサーバーにアクセスしたときに、Hello, World!と表示するコード
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// サーバーを起動するコード
app.listen(PORT, () => {
  console.log('サーバーが起動しました');
});