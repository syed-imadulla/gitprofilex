import { RequestPipeline } from '../middleware/RequestPipeline';
import { RequestContext } from '../context/RequestContext';
import { randomUUID } from 'crypto';

import { injectable, inject } from 'tsyringe';

@injectable()
export class RestClient {
  constructor(@inject(RequestPipeline) private pipeline: RequestPipeline) {}

  async get<T>(endpoint: string): Promise<T> {
    const context: RequestContext = {
      id: randomUUID(),
      url: `https://api.github.com${endpoint}`,
      method: 'GET',
      headers: { 
        'Accept': 'application/vnd.github.v3+json',
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
      },
      startTime: Date.now(),
      attempt: 1
    };

    const finalHandler = async (ctx: RequestContext) => fetch(ctx.url, {
      method: ctx.method,
      headers: ctx.headers
    });

    const response = await this.pipeline.execute(context, finalHandler);
    if (!response.ok) throw new Error('REST request failed');
    return response.json() as Promise<T>;
  }
}
