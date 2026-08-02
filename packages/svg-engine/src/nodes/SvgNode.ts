export class SvgNode {
  constructor(
    public readonly tag: string,
    public readonly attributes: Record<string, string | number> = {},
    public readonly children: SvgNode[] = [],
    public readonly content?: string
  ) {}
}
