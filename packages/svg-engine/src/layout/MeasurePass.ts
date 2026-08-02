import { VirtualNode } from '../nodes/VirtualNode';
import { LayoutNode } from '../nodes/LayoutNode';
import { Constraints } from './Constraints';
import { RenderContext } from '../engine/RenderContext';

export class MeasurePass {
  execute(root: VirtualNode, constraints: Constraints, context: RenderContext): LayoutNode {
    return root.measure(constraints, context);
  }
}
