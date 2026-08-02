import { RequestContext } from '../context/RequestContext';

export type NextFunction = (context: RequestContext) => Promise<Response>;
export interface Middleware {
  handle(context: RequestContext, next: NextFunction): Promise<Response>;
}

import { injectable } from 'tsyringe';

@injectable()
export class RequestPipeline {
  private middlewares: Middleware[] = [];

  use(middleware: Middleware) {
    this.middlewares.push(middleware);
    return this;
  }

  async execute(context: RequestContext, finalHandler: NextFunction): Promise<Response> {
    let index = -1;
    
    const dispatch = async (i: number, ctx: RequestContext): Promise<Response> => {
      if (i <= index) throw new Error('next() called multiple times');
      index = i;
      let fn = this.middlewares[i]?.handle.bind(this.middlewares[i]);
      if (i === this.middlewares.length) fn = finalHandler;
      if (!fn) throw new Error('Middleware chain broken');
      
      return fn(ctx, (nextCtx) => dispatch(i + 1, nextCtx));
    };

    return dispatch(0, context);
  }
}
