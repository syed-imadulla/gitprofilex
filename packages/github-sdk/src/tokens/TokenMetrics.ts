import { MetricsCollector } from '../interfaces/MetricsCollector';
export class TokenMetrics {
  constructor(private metrics: MetricsCollector) {}
  // TODO: Expose token limits as prometheus metrics
}
