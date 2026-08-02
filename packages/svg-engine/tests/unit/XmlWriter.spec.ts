import { describe, it, expect } from 'vitest';
import { XmlWriter } from '../../src/render/XmlWriter';
import { SvgNode } from '../../src/nodes/SvgNode';

describe('XmlWriter', () => {
  it('should serialize self-closing tags', () => {
    const writer = new XmlWriter();
    const node = new SvgNode('rect', { width: 100, height: 50 });
    expect(writer.write(node)).toBe('<rect width="100" height="50" />');
  });

  it('should serialize nested tags', () => {
    const writer = new XmlWriter();
    const node = new SvgNode('g', {}, [
      new SvgNode('rect', { width: 100 })
    ]);
    expect(writer.write(node)).toBe('<g><rect width="100" /></g>');
  });
});
