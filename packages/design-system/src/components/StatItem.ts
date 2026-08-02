import { ElementNode } from '../core/ElementNode';
import { VirtualNode } from '@gitprofilex/svg-engine';
import { escapeXml } from '../utils/escape';

export class StatItem extends ElementNode {
  constructor(label: string, value: string | number, iconSvg?: string, showIcon = true) {
    const children: VirtualNode[] = [
      new ElementNode('text', { content: escapeXml(label), class: 'stat-label' }),
      new ElementNode('text', { content: escapeXml(String(value)), class: 'stat-value' })
    ];
    if (showIcon && iconSvg) {
      // Very naive icon injection
      children.unshift(new ElementNode('g', { content: iconSvg, class: 'stat-icon' }));
    }
    super('g', { class: 'stat-item' }, children);
  }
}
