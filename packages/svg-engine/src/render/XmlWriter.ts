import { SvgNode } from '../nodes/SvgNode';

export class XmlWriter {
  write(node: SvgNode): string {
    const attrStr = Object.entries(node.attributes || {})
      .map(([k, v]) => `${k}="${v}"`)
      .join(' ');
    
    const opening = attrStr ? `<${node.tag} ${attrStr}>` : `<${node.tag}>`;
    
    if (node.content) {
      return `${opening}${node.content}</${node.tag}>`;
    }
    
    if (node.children.length > 0) {
      const childrenStr = node.children.map(c => this.write(c)).join('');
      return `${opening}${childrenStr}</${node.tag}>`;
    }
    
    // Self-closing
    return attrStr ? `<${node.tag} ${attrStr} />` : `<${node.tag} />`;
  }
}
