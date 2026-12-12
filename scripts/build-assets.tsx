/**
 * Builds the SVG assets in assets/ for README.md.
 *
 *     cd scripts && bun install && bun run build
 *
 * Content comes from content.ts, drawing from readme-assets/.
 * Star counts come from the GitHub API (set GITHUB_TOKEN to raise the rate limit)
 * and the latest post from the blog feed, so the workflow can rebuild on a schedule.
 * Fonts and the avatar are cached in scripts/.cache.
 */

import { join } from 'node:path';
import * as content from './content';
import * as c from './readme-assets/components';
import { heightOf } from './readme-assets/draw';
import {
  cached,
  githubStars,
  latestPost,
  repoStars
} from './readme-assets/fetch';
import { OUT } from './readme-assets/paths';
import { JACKET_COLOURS, W } from './readme-assets/tokens';

async function write(name: string, svg: Promise<string>) {
  await Bun.write(join(OUT, name), await svg);
  console.log(`  ${name}`);
}

const { total, repoCount, perRepo } = await githubStars(content.USER);
for (const full of content.STAR_REPOS) {
  perRepo[full] ??= await repoStars(full);
}
const post = await latestPost(content.FEED_URL);
console.log(
  `stars: ${total} across ${repoCount} repos / latest post: ${post.title} (${post.date})`
);

const avatar = await cached(
  `https://github.com/${content.USER}.png?size=400`,
  'avatar.png'
);
await write(
  'hero.svg',
  c.hero({ ...content.HERO, stars: total, repos: repoCount, avatar })
);
await write('signature.svg', c.signature());

for (const [name, label, icon, primary] of content.BUTTONS) {
  await write(`${name}.svg`, c.linkButton(label, icon, primary));
  await write(`${name}-dark.svg`, c.linkButton(label, icon, primary, true));
}
for (const [name, label, icon] of content.FOOTER_LINKS) {
  await write(`${name}.svg`, c.footerLink(label, icon));
  await write(`${name}-dark.svg`, c.footerLink(label, icon, true));
}

for (const [name, label] of Object.entries(content.AWARDS)) {
  await write(`${name}.svg`, c.awardChip(label));
}
for (const full of content.STAR_REPOS) {
  await write(
    `stars-${full.split('/')[1]}.svg`,
    c.starChip(perRepo[full] ?? 0)
  );
}

for (const [name, title, kind] of content.BANDS) {
  await write(`${name}.svg`, c.band(title, kind));
}
for (const [level, title, desc, chips] of content.LEVELS) {
  await write(`skills-${level}.svg`, c.skillsRow(level, title, desc, chips));
}

// Two panels side by side; they share a height like the site's home page.
const pw = (W - 8) / 2;
const historyPanel = (height?: number) =>
  c.panel(
    'History',
    content.HISTORY_DESC,
    'circle',
    <c.HistoryPreview entries={content.HISTORY.slice(0, 3)} />,
    pw,
    height
  );
const blogPanel = (height?: number) =>
  c.panel(
    'Blog',
    content.BLOG_DESC,
    'triangle',
    <c.BlogPreview
      title={post.title}
      date={post.date}
      colour={JACKET_COLOURS[post.index % 4] ?? 'iris'}
    />,
    pw,
    height
  );
const ph = Math.max(
  heightOf(await historyPanel()),
  heightOf(await blogPanel())
);
await write('panel-history.svg', historyPanel(ph));
await write('panel-blog.svg', blogPanel(ph));
