import { VirtualNode } from '@gitprofilex/svg-engine';
import { ElementNode } from '../core/ElementNode';

export class StatGrid extends ElementNode {
  constructor(items: VirtualNode[]) {
    // Basic vertical stack layout for stats
    const positionedItems = items.map((item, index) => {
      return new ElementNode('g', { transform: `translate(0, ${index * 25})` }, [item]);
    });
    super('g', { class: 'stat-grid' }, positionedItems);
  }
}
