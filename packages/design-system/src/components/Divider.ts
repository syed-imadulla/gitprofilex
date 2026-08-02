import { ElementNode } from '../core/ElementNode';

export class Divider extends ElementNode {
  constructor() {
    super('line', { class: 'divider', x1: 0, x2: '100%', y1: 0, y2: 0 });
  }
}
