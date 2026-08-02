export class Constraints {
  constructor(
    public readonly minWidth: number = 0,
    public readonly maxWidth: number = Infinity,
    public readonly minHeight: number = 0,
    public readonly maxHeight: number = Infinity
  ) {}

  constrainWidth(width: number): number {
    return Math.max(this.minWidth, Math.min(this.maxWidth, width));
  }

  constrainHeight(height: number): number {
    return Math.max(this.minHeight, Math.min(this.maxHeight, height));
  }
}
