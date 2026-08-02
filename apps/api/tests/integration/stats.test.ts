import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../src/app';

describe('GET /api/v1/stats', () => {
  it('should return 400 if username is missing', async () => {
    const res = await request(app).get('/api/v1/stats');
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation Error');
  });

  // Mocking the DI container for a full integration test goes here
  it.skip('should return SVG image for valid username', async () => {
    const res = await request(app).get('/api/v1/stats?username=testuser');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('image/svg+xml');
  });
});
