/** Network access: cached downloads, Google Fonts, GitHub API, blog feed. */

import { join } from 'node:path';
import { CACHE } from './paths';

const UA = 'caru-ini-readme';

async function get(
  url: string,
  headers: Record<string, string> = {}
): Promise<Response> {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, Accept: 'application/json, */*', ...headers },
    signal: AbortSignal.timeout(60_000)
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}: ${url}`);
  return res;
}

export async function cached(url: string, name: string): Promise<string> {
  const path = join(CACHE, name);
  if (!(await Bun.file(path).exists())) {
    await Bun.write(path, await (await get(url)).arrayBuffer());
  }
  return path;
}

/** A static instance of a Google Font: Satori draws variable fonts only at their default weight. */
export async function googleFont(
  family: string,
  weight: number
): Promise<string> {
  const name = `${family.toLowerCase().replaceAll(' ', '')}-${weight}.ttf`;
  if (await Bun.file(join(CACHE, name)).exists()) return join(CACHE, name);
  const query = `${family.replaceAll(' ', '+')}:wght@${weight}`;
  const css = await (
    await get(`https://fonts.googleapis.com/css2?family=${query}`)
  ).text();
  // Without a browser User-Agent the CSS API links plain TrueType files.
  const url = css.match(/url\((\S+?\.ttf)\)/)?.[1];
  if (!url) throw new Error(`no TrueType file for ${family} ${weight}`);
  return cached(url, name);
}

async function ghJson<T>(url: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json'
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return (await get(url, headers)).json() as Promise<T>;
}

type Repo = { full_name: string; fork: boolean; stargazers_count: number };

/** Total stars and public repo count for `user`, plus stars per repo (forks excluded). */
export async function githubStars(user: string) {
  const repos: Repo[] = [];
  for (let page = 1; ; page++) {
    const chunk = await ghJson<Repo[]>(
      `https://api.github.com/users/${user}/repos?per_page=100&page=${page}`
    );
    repos.push(...chunk);
    if (chunk.length < 100) break;
  }
  const own = repos.filter((r) => !r.fork);
  const perRepo: Record<string, number> = Object.fromEntries(
    own.map((r) => [r.full_name, r.stargazers_count])
  );
  const total = own.reduce((sum, r) => sum + r.stargazers_count, 0);
  return { total, repoCount: own.length, perRepo };
}

export async function repoStars(fullName: string): Promise<number> {
  const repo = await ghJson<Repo>(`https://api.github.com/repos/${fullName}`);
  return repo.stargazers_count;
}

type FeedItem = {
  title: string;
  date_published?: string;
  date_modified?: string;
};

/** Title, date as Y.M.D and index-from-oldest of the newest post in a JSON Feed. */
export async function latestPost(feedUrl: string) {
  const { items } = (await (await get(feedUrl)).json()) as {
    items: FeedItem[];
  };
  const item = items[0];
  if (!item) throw new Error(`${feedUrl} has no posts`);
  const date = (item.date_published || item.date_modified || '').slice(0, 10);
  const [y, m, d] = date.split('-').map(Number);
  return { title: item.title, date: `${y}.${m}.${d}`, index: items.length - 1 };
}
