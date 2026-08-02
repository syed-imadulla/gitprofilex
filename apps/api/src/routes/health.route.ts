import { Router } from 'express';

const router = Router();
router.get('/', (req, res) => res.status(200).json({ status: 'ok', uptime: process.uptime() }));
router.get('/metrics', (req, res) => res.status(200).json({ activeRequests: 0 })); // Placeholder for Prometheus
export { router as healthRouter };
