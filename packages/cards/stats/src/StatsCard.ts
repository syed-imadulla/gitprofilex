import { VirtualNode } from '@gitprofilex/svg-engine';
import { ElementNode, Title, StatItem, StatGrid, RankBadge, Divider } from '@gitprofilex/design-system';
import { StatsStyles } from './theme/StatsStyles';
import { applyTheme, StatsThemeOptions } from './theme/StatsTheme';
import { StatsLayoutOptions } from './layout/StatsLayout';
import { StatsIcons } from './icons/StatsIcons';
// Import DTO type without coupling to the plugin implementation directly if possible, or define locally.
// We'll define a local interface to keep it decoupled from the specific plugin data.
export interface StatsCardInput {
  name: string;
  totalStars: number;
  totalCommits: number;
  totalPrs: number;
  totalIssues: number;
  contributedTo: number;
  rank: string;
}

export class StatsCard {
  constructor(
    private data: StatsCardInput,
    private layout: StatsLayoutOptions = { width: 495, height: 195 },
    private theme: StatsThemeOptions = {},
    private options: { showIcons?: boolean; showRank?: boolean } = { showIcons: true, showRank: true }
  ) {}

  build(): VirtualNode {
    const items = [
      new StatItem('Total Stars', this.data.totalStars, StatsIcons.star, this.options.showIcons),
      new StatItem('Total Commits', this.data.totalCommits, StatsIcons.commit, this.options.showIcons),
      new StatItem('Total PRs', this.data.totalPrs, '', this.options.showIcons),
      new StatItem('Total Issues', this.data.totalIssues, '', this.options.showIcons),
      new StatItem('Contributed to', this.data.contributedTo, '', this.options.showIcons)
    ];

    const children: VirtualNode[] = [
      new ElementNode('style', { content: StatsStyles + applyTheme(this.theme) }),
      new ElementNode('rect', { 
        width: this.layout.width, 
        height: this.layout.height, 
        class: 'card-bg',
        stroke: this.layout.showBorder ? 'var(--border-color)' : 'none'
      }),
      new Title(`${this.data.name}'s GitHub Stats`),
      new ElementNode('line', { class: 'divider', x1: 25, x2: this.layout.width - 25, y1: 55, y2: 55 }),
      new ElementNode('g', { transform: 'translate(25, 75)' }, [new StatGrid(items)])
    ];

    if (this.options.showRank) {
      children.push(new RankBadge(this.data.rank));
    }

    // Wrap everything in an svg VirtualNode
    return new ElementNode('svg', {
      width: this.layout.width,
      height: this.layout.height,
      viewBox: `0 0 ${this.layout.width} ${this.layout.height}`,
      xmlns: 'http://www.w3.org/2000/svg'
    }, children);
  }
}
