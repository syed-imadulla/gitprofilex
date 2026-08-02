export abstract class VirtualNode {
  constructor(
    public readonly type: string,
    public readonly props: Record<string, any> = {},
    public readonly children: VirtualNode[] = []
  ) {}

  // Component-specific measure logic
  abstract measure(constraints: import('../layout/Constraints').Constraints, context: import('../engine/RenderContext').RenderContext): import('./LayoutNode').LayoutNode;
}
