export interface FontMetricsProvider {
  measureTextWidth(text: string, fontSize: number, fontWeight?: string): number;
}

/**
 * Heuristic text-width estimator for non-DOM environments.
 *
 * Uses a simple character-count × char-width approach. Accurate enough for
 * proportional fonts at typical card sizes.
 *
 * Memoization: The layout pass calls this for the same strings repeatedly
 * (e.g., stat labels, values). An LRU-style Map caps memory while eliminating
 * the redundant float multiplications on repeat calls.
 */
export class HeuristicFontMetrics implements FontMetricsProvider {
  private static readonly CACHE_MAX = 1_000;
  private readonly cache = new Map<string, number>();

  measureTextWidth(text: string, fontSize: number, fontWeight = 'normal'): number {
    const key = `${text}|${fontSize}|${fontWeight}`;

    const cached = this.cache.get(key);
    if (cached !== undefined) return cached;

    // Rough heuristic: bold text is ~5% wider than normal
    const weightMultiplier = fontWeight === 'bold' || fontWeight === '700' ? 0.63 : 0.60;
    const result = text.length * fontSize * weightMultiplier;

    // Evict oldest entry if at capacity to keep memory bounded
    if (this.cache.size >= HeuristicFontMetrics.CACHE_MAX) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) this.cache.delete(firstKey);
    }

    this.cache.set(key, result);
    return result;
  }
}
