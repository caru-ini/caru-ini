import { join } from 'node:path';

const ROOT = join(import.meta.dir, '..', '..');
export const LOGOS = join(ROOT, 'scripts', 'logos');
export const CACHE = join(ROOT, 'scripts', '.cache');
export const OUT = join(ROOT, 'assets');
