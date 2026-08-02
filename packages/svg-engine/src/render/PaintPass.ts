import { LayoutNode } from '../nodes/LayoutNode';
import { SvgNode } from '../nodes/SvgNode';
import { RenderContext } from '../engine/RenderContext';

export interface Paintable {
  paint(layout: LayoutNode, context: RenderContext): SvgNode;
}

export class PaintPass {
  execute(root: LayoutNode, context: RenderContext): SvgNode {
    if ('paint' in root.virtualNode) {
      return (root.virtualNode as unknown as Paintable).paint(root, context);
    }
    // Default fallback
    return new SvgNode('g', { transform: `translate(${root.x}, ${root.y})` }, 
      root.children.map(c => this.execute(c, context))
    );
  }
}
