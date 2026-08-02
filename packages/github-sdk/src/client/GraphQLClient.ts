import { RequestPipeline } from '../middleware/RequestPipeline';
import { RequestContext } from '../context/RequestContext';
import { randomUUID } from 'crypto';

export class GraphQLClient {
  constructor(private pipeline: RequestPipeline) {}

  async query<T>(queryStr: string, variables?: Record<string, any>): Promise<T> {
    const context: RequestContext = {
      id: randomUUID(),
      url: 'https://api.github.com/graphql',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: queryStr, variables }),
      startTime: Date.now(),
      attempt: 1
    };

    const finalHandler = async (ctx: RequestContext) => fetch(ctx.url, {
      method: ctx.method,
      headers: ctx.headers,
      body: ctx.body
    });

    const response = await this.pipeline.execute(context, finalHandler);
    if (!response.ok) throw new Error('GraphQL request failed');
    const data = await response.json();
    return data as T;
  }
}
