import { mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const distDir = 'dist';
const indexHtml = join(distDir, 'index.html');

const routes = [
  'mobile-app',
  'shop',
  'services',
  'services/grooming',
  'services/vaccination',
  'services/vet-consultation',
  'services/health-checkup',
  'cart',
  'checkout',
  'account',
  'login',
  'register',
  'vendor-register',
  'about',
  'contact',
  'terms',
  'privacy',
  'refund-policy',
];

for (const route of routes) {
  const dir = join(distDir, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(indexHtml, join(dir, 'index.html'));
}

copyFileSync(indexHtml, join(distDir, '404.html'));
console.log(`Generated static SPA fallbacks for ${routes.length} routes.`);
