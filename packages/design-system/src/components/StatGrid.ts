import { VirtualNode } from '@gitprofilex/svg-engine';
import { ElementNode } from '../core/ElementNode';

export class StatGrid extends ElementNode {
  constructor(items: VirtualNode[]) {
    // In a real flex engine, we'd use Stack/Grid. Here we just group.
    super('g', { class: 'stat-grid' }, items);
  }
}
