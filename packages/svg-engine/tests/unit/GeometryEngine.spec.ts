import { describe, it, expect } from 'vitest';
import { GeometryEngine } from '../../src/engine/GeometryEngine';

describe('GeometryEngine', () => {
  it('should calculate cartesian coordinates', () => {
    const coords = GeometryEngine.polarToCartesian(0, 0, 10, 90);
    expect(coords.x).toBeCloseTo(10, 5);
    expect(coords.y).toBeCloseTo(0, 5);
  });
});
