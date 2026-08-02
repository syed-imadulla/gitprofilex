import { VirtualNode } from './VirtualNode';

export class LayoutNode {
  public x: number = 0;
  public y: number = 0;
  
  constructor(
    public readonly virtualNode: VirtualNode,
    public width: number,
    public height: number,
    public readonly children: LayoutNode[] = []
  ) {}
}
