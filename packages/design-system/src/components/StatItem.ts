import { ElementNode } from '../core/ElementNode';
import { VirtualNode } from '@gitprofilex/svg-engine';
import { escapeXml } from '../utils/escape';

export class StatItem extends ElementNode {
  constructor(label: string, value: string | number, iconSvg?: string, showIcon = true) {
    const children: VirtualNode[] = [
      new ElementNode('text', { content: escapeXml(label), class: 'stat-label', x: showIcon ? 25 : 0, y: 12.5 }),
      new ElementNode('text', { content: escapeXml(String(value)), class: 'stat-value', x: showIcon ? 150 : 125, y: 12.5 })
    ];
    if (showIcon && iconSvg) {
      // Very naive icon injection
      children.unshift(new ElementNode('g', { content: iconSvg, class: 'stat-icon', transform: 'translate(0, 0)' }));
    }
    super('g', { class: 'stat-item' }, children);
  }
}
