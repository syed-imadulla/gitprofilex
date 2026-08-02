export class SvgOptimizer {
  optimize(xml: string): string {
    // Remove unnecessary whitespace and newlines for payload reduction
    return xml.replace(/>\s+</g, '><').trim();
  }
}
