import { VirtualNode, LayoutNode, Constraints, RenderContext, SvgNode, Paintable } from '@gitprofilex/svg-engine';

export class ElementNode extends VirtualNode implements Paintable {
  constructor(
    public readonly tag: string,
    public readonly props: Record<string, any> = {},
    public readonly children: VirtualNode[] = []
  ) {
    super(tag, props, children);
  }

  measure(constraints: Constraints, context: RenderContext): LayoutNode {
    // Simple mock measure: return constraints min or explicit width/height
    const width = this.props.width || constraints.minWidth;
    const height = this.props.height || constraints.minHeight;
    const layout = new LayoutNode(this, width, height);
    
    // Measure children
    for (const child of this.children) {
      layout.children.push(child.measure(constraints, context));
    }
    return layout;
  }

  paint(layout: LayoutNode, context: RenderContext): SvgNode {
    const svgChildren = layout.children.map(childLayout => {
       if ('paint' in childLayout.virtualNode) {
          return (childLayout.virtualNode as any).paint(childLayout, context);
       }
       return new SvgNode('g');
    });
    
    // Merge explicit coordinates into attributes, but only for certain elements
    const attrs = { ...this.props };
    const elementsSupportingXY = ['rect', 'text', 'svg', 'image', 'foreignObject'];
    
    if (elementsSupportingXY.includes(this.tag)) {
      if (layout.x !== undefined && attrs.x === undefined && layout.x !== 0) attrs.x = layout.x;
      if (layout.y !== undefined && attrs.y === undefined && layout.y !== 0) attrs.y = layout.y;
    }

    // Filter out internal props
    delete attrs.width;
    delete attrs.height;
    if (this.props.width !== undefined) attrs.width = this.props.width;
    if (this.props.height !== undefined) attrs.height = this.props.height;

    // Extract content from attributes so it isn't rendered as an HTML attribute
    const content = attrs.content;
    delete attrs.content;

    return new SvgNode(this.tag, attrs, svgChildren, content);
  }
}
