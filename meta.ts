/**
 * Repositories to clone into `sources/` (git-ignored, see `scripts/cli.ts`) and generate skills from
 */
export const sources = {
  vue: 'https://github.com/vuejs/docs',
  nuxt: 'https://github.com/nuxt/nuxt',
  vite: 'https://github.com/vitejs/vite',
  unocss: 'https://github.com/unocss/unocss',
  pnpm: 'https://github.com/pnpm/pnpm.io',
  pinia: 'https://github.com/vuejs/pinia',
  vitest: 'https://github.com/vitest-dev/vitest',
  vitepress: 'https://github.com/vuejs/vitepress',
  nitro: 'https://github.com/nitrojs/nitro',
}

/**
 * Hand-written skills with Anthony Fu's preferences/tastes/recommendations
 */
export const manual = [
  'antfu',
  'antfu-create-pr',
  'antfu-dispatcher',
  'antfu-issue-triage',
  'antfu-query',
  'antfu-repo-security',
  'antfu-review',
  'antfu-simplify',
  'antfu-upgrade-deps',
]
