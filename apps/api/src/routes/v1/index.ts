import { Router } from 'express';
import { githubRouter } from './github.router';

export const v1Router = Router();

v1Router.use('/github', githubRouter);
