import 'reflect-metadata';
import { app } from './app';
import { logger } from './config/logger';
import { env } from './config/env';
import './di/container';

const PORT = env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT}`);
});
