import nextConfig from 'eslint-config-next';

export default [
  {
    ignores: [
      '.next/**',
      '.upgrade-worktree/**',
      'dist/**',
      'out/**',
      'temp_eventdetail.tsx',
    ],
  },
  ...nextConfig,
];
