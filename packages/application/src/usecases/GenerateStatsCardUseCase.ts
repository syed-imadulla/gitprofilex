import { inject, injectable } from 'tsyringe';
import { GithubAggregator, GithubTransformer } from '@gitprofilex/plugin-github';
import { StatsCard } from '@gitprofilex/card-stats';
import { SvgSerializer, Constraints, RenderContext, HeuristicFontMetrics } from '@gitprofilex/svg-engine';
import { ThemeResolver } from '@gitprofilex/theme-engine';

export interface GenerateStatsCardCommand {
  username: string;
  countPrivate?: boolean;
  showIcons?: boolean;
  /** Theme name (e.g. 'dracula', 'github-dark'). Defaults to built-in dark theme. */
  theme?: string;
}

@injectable()
export class GenerateStatsCardUseCase {
  constructor(
    @inject(GithubAggregator) private aggregator: GithubAggregator,
    @inject(GithubTransformer) private transformer: GithubTransformer
  ) {}

  async execute(command: GenerateStatsCardCommand): Promise<string> {
    // 1. Aggregate raw GitHub data
    const aggregated = await this.aggregator.aggregateStats(command.username, command.countPrivate);

    // 2. Transform to card DTO
    const statsData = this.transformer.transformToStatsCard(aggregated);

    // 3. Resolve theme name → palette (unknown names fall back to default)
    const themePalette = ThemeResolver.resolve(command.theme);

    // 4. Build component tree
    const card = new StatsCard(
      statsData,
      { width: 495, height: 195 },
      themePalette,                              // StatsThemeOptions (bgColor, titleColor…)
      { showIcons: command.showIcons !== false }
    );
    const virtualNode = card.build();

    // 5. Render to SVG XML string
    const serializer = new SvgSerializer();
    const context: RenderContext = { theme: {}, fontMetrics: new HeuristicFontMetrics() };

    return serializer.serialize(virtualNode, new Constraints(), context);
  }
}
