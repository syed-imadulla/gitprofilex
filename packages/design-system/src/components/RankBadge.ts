import { ElementNode } from '../core/ElementNode';
import { VirtualNode } from '@gitprofilex/svg-engine';

import { escapeXml } from '../utils/escape';

export class RankBadge extends ElementNode {
  constructor(rank: string) {
    const children: VirtualNode[] = [
      new ElementNode('circle', { class: 'rank-circle', cx: 40, cy: 40, r: 38 }),
      new ElementNode('text', { content: escapeXml(rank), class: 'rank-text', x: 40, y: 40 })
    ];
    super('g', { class: 'rank-badge', transform: 'translate(400, 50)' }, children);
  }
}
