import express from 'express';
import { v1Router } from './routes/v1';

export const app = express();

app.use(express.json());
app.use('/api/v1', v1Router);

// TODO: Add global error handler middleware
