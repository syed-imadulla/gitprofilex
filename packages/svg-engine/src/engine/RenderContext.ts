import { FontMetricsProvider } from './FontMetricsProvider';

export interface RenderContext {
  theme: Record<string, string>;
  fontMetrics: FontMetricsProvider;
}
