import { ElementNode } from '../core/ElementNode';

import { escapeXml } from '../utils/escape';

export class Title extends ElementNode {
  constructor(text: string) {
    super('text', { content: escapeXml(text), class: 'card-title' });
  }
}
