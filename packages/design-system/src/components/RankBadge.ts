import { ElementNode } from '../core/ElementNode';

import { escapeXml } from '../utils/escape';

export class RankBadge extends ElementNode {
  constructor(rank: string) {
    super('g', { class: 'rank-badge' }, [
      new ElementNode('circle', { r: 40, class: 'rank-circle' }),
      new ElementNode('text', { content: escapeXml(rank), class: 'rank-text' })
    ]);
  }
}
