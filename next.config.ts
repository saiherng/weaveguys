import type { NextConfig } from 'next';

// The site is exported as static files for GitHub Pages, which serves it from /weaveguys.
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH. Locally it is empty, so the site runs at /.
const config: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  trailingSlash: true,
};

export default config;
