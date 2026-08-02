import { bench, describe } from 'vitest';
import { XmlWriter } from '../../src/render/XmlWriter';
import { SvgNode } from '../../src/nodes/SvgNode';

describe('XmlWriter Performance', () => {
  const writer = new XmlWriter();
  const node = new SvgNode('g', {}, Array.from({ length: 100 }).map(() => 
    new SvgNode('rect', { x: 0, y: 0, width: 10, height: 10 })
  ));

  bench('write 100 nested nodes', () => {
    writer.write(node);
  });
});
