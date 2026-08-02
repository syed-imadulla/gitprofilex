import app from './app';
import { logger } from './middlewares/logger.middleware';
import { env } from './config/env';

const PORT = env.PORT;

app.listen(PORT, () => {
  logger.info(`Server listening on port ${PORT}`);
});
