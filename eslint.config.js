import js from '@eslint/js';
import react from 'eslint-plugin-react';
import globals from 'globals';
import hooks from 'eslint-plugin-react-hooks';

export default [
  { ignores: ['node_modules/**', 'dist/**', 'docs/**', 'coverage/**', 'public/mockServiceWorker.js', 'cypress/videos/**', 'cypress/screenshots/**'] },
  {
    files: ['**/*.{js,jsx,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { react, 'react-hooks': hooks },
    rules: {
      ...js.configs.recommended.rules,
      'react/jsx-uses-react': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'react/jsx-uses-vars': 'error',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  { files: ['tests/**/*'], languageOptions: { globals: globals.jest } },
  { files: ['cypress/**/*.js'], languageOptions: { globals: { ...globals.mocha, cy: 'readonly', Cypress: 'readonly' } } },
];
