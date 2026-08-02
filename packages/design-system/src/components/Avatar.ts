import { ElementNode } from '../core/ElementNode';

export class Avatar extends ElementNode {
  constructor(url: string) {
    // Note: External images in SVG require Base64 encoding for pure SVGs. 
    // We assume the URL is already processed or we use <image href="..." />
    super('image', { href: url, width: 50, height: 50, class: 'avatar' });
  }
}
