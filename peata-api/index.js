import 'dotenv/config';
import express from 'express';
import petsRouter from './api/pets/index.js';
import { connectDB } from './db/index.js';
import cors from 'cors';

const app = express();
const port = Number(process.env.PORT ?? 8080);

app.use(express.json());

app.use(cors({ origin: 'http://localhost:5173' }));

app.use('/api/pets', petsRouter);

await connectDB();

app.listen(port, 'localhost', () => {
  console.log(`Peata API running at http://localhost:${port}`);
});