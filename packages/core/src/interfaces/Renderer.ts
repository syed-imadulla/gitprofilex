import { Card } from './Card';
export interface Renderer {
  render(card: Card, options?: any): string | Buffer;
}
