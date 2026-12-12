/** What the README shows. Edit this, then run `bun run build` in scripts/. */

import type { Kind } from './readme-assets/tokens';

export const USER = 'caru-ini';
export const FEED_URL = 'https://caru.moe/blog/feed.json';

export const HERO = {
  name: 'Caru',
  role: 'Student / Web engineer',
  intro:
    'Aspiring engineer studying at INIAD, Toyo University (class of 2028). ' +
    'I love building for the web and have been programming since junior high school.'
};

export const BUTTONS: [
  stem: string,
  label: string,
  icon: string,
  primary: boolean
][] = [
  ['btn-portfolio', 'caru.moe', 'icon-globe', true],
  ['btn-runa', 'Runa.dev', 'runa', false],
  ['btn-blog', 'Blog', 'icon-filetext', false],
  ['btn-zenn', 'Zenn', 'zenn', false],
  ['btn-sponsor', 'Sponsor', 'icon-heart', false]
];

export const FOOTER_LINKS: [stem: string, label: string, icon: string][] = [
  ['link-github', 'GitHub', 'github'],
  ['link-x', 'X', 'x'],
  ['link-discord', 'Discord', 'discord'],
  ['link-mail', 'Mail', 'icon-envelope']
];

export const AWARDS: Record<string, string> = {
  'award-giiku-2024-vol18': '技育CAMP Hackathon 2024 Vol.18 · Effort Award',
  'award-giiku-2025-vol1': '技育CAMP Hackathon 2025 Vol.1 · Excellence Award',
  'award-giikuhaku-2025-vol2': '技育博 2025 Vol.2 · DeNA Award · CARTA Award'
};

// Repos that get a StarChip (stars-<repo>.svg).
export const STAR_REPOS = [
  'frourios/magnito',
  `${USER}/stack-diagram`,
  `${USER}/discord-bot-template`,
  `${USER}/modal-comfyui`,
  `${USER}/novelai-sdk`,
  `${USER}/next-authjs-template`
];

export const BANDS: [stem: string, title: string, mark: Kind][] = [
  ['band-projects', 'Projects', 'pentagon'],
  ['band-skills', 'Skills', 'square']
];

export const LEVELS: [
  level: number,
  title: string,
  desc: string,
  chips: [label: string, icon: string][]
][] = [
  [
    3,
    'Work-ready',
    'Used in real work, such as internships.',
    [
      ['TypeScript', 'typescript'],
      ['Next.js', 'nextjs'],
      ['React', 'react'],
      ['Prisma', 'prisma'],
      ['Tailwind CSS', 'tailwindcss'],
      ['Python', 'python'],
      ['Docker', 'docker'],
      ['Cloudflare Workers', 'cloudflare-workers'],
      ['Claude Code', 'claude'],
      ['Codex', 'openai'],
      ['Orca', 'orca']
    ]
  ],
  [
    2,
    'Side-project ready',
    'Can ship working things in side projects and hackathons.',
    [
      ['Auth.js', 'authjs'],
      ['Better Auth', 'betterauth'],
      ['shadcn/ui', 'shadcnui'],
      ['Hono', 'hono'],
      ['Fastify', 'fastify'],
      ['Frourio', 'frourio'],
      ['FastAPI', 'fastapi'],
      ['Pydantic', 'pydantic'],
      ['PostgreSQL', 'postgresql'],
      ['Drizzle ORM', 'drizzle'],
      ['OpenAI API', 'openai'],
      ['Git', 'git'],
      ['pnpm workspace', 'pnpm'],
      ['Turborepo', 'turborepo'],
      ['Cloudflare D1', 'cloudflare'],
      ['Modal', 'modal']
    ]
  ],
  [
    1,
    'Have tried',
    'Touched in tutorials, small experiments, or with heavy AI assistance.',
    [
      ['GCP', 'gcp'],
      ['Ruby on Rails', 'rails']
    ]
  ]
];

// Newest first; the History panel shows the top three.
export const HISTORY: [date: string, title: string][] = [
  ['2026.9', 'MIXI, Inc. — Dive into MIXI internship'],
  ['2026.7', 'DMM.com LLC — DMM_Core internship'],
  ['2026.3', 'Alaia Inc. — internship']
];

export const HISTORY_DESC =
  'Awards and internships, in order since I started programming at 14.';
export const BLOG_DESC =
  'Notes on things I tripped over while building, and tools that turned out to be worth it.';
