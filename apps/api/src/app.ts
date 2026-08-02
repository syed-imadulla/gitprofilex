import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { requestIdMiddleware } from './middlewares/requestId.middleware';
import { loggerMiddleware } from './middlewares/logger.middleware';
import { errorMiddleware, notFoundMiddleware } from './middlewares/error.middleware';
import { globalRateLimiter } from './middlewares/rateLimiter.middleware';
import { statsRouter } from './routes/stats.route';
import { healthRouter } from './routes/health.route';

const app = express();

// Global Middlewares
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(requestIdMiddleware);
app.use(loggerMiddleware);
app.use(globalRateLimiter);

// Routes
app.use('/health', healthRouter);
app.use('/api/v1/stats', statsRouter);

// Error Handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
