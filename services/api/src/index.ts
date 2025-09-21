import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import loggingMiddleware from './middlewares/loggingMiddleware';
import v1Routes from './routes/v1';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());
app.use(loggingMiddleware);

app.use('/api/v1', v1Routes);

app.listen(port, () => {
  console.log(`API listening at http://localhost:${port}`);
});

export default app; // For testing