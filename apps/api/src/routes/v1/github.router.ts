import { Router } from 'express';

export const githubRouter = Router();

githubRouter.get('/stats', (req, res) => {
  // TODO: Implement github stats route
  res.send('Github Stats');
});
