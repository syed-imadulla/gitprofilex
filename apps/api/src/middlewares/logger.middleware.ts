import pinoHttp from 'pino-http';
import pino from 'pino';

export const logger = pino({ level: 'info' });

export const loggerMiddleware = pinoHttp({
  logger,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  genReqId: (req: any) => req.id,
  autoLogging: { ignore: (req) => req.url === '/health' }
});
