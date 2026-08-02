import { VirtualNode } from '../nodes/VirtualNode';
import { Constraints } from '../layout/Constraints';
import { RenderContext } from '../engine/RenderContext';
import { MeasurePass } from '../layout/MeasurePass';
import { LayoutPass } from '../layout/LayoutPass';
import { PaintPass } from '../render/PaintPass';
import { XmlWriter } from '../render/XmlWriter';
import { SvgOptimizer } from '../render/SvgOptimizer';

export class SvgSerializer {
  constructor(
    private measurePass = new MeasurePass(),
    private layoutPass = new LayoutPass(),
    private paintPass = new PaintPass(),
    private writer = new XmlWriter(),
    private optimizer = new SvgOptimizer()
  ) {}

  serialize(root: VirtualNode, constraints: Constraints, context: RenderContext): string {
    const layoutTree = this.measurePass.execute(root, constraints, context);
    this.layoutPass.execute(layoutTree);
    const ast = this.paintPass.execute(layoutTree, context);
    const rawXml = this.writer.write(ast);
    return this.optimizer.optimize(rawXml);
  }
}
