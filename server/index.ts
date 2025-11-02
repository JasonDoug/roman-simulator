import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.post('/character', (req, res) => {
  // TODO: Implement character creation logic
  res.json({ message: 'Character created successfully' });
});

app.post('/chat', (req, res) => {
  // TODO: Implement chat logic
  res.json({ message: 'Chat message received' });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
