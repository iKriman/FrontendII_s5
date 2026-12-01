module.exports = {
  testEnvironment: '<rootDir>/tests/config/browser-environment.cjs',
  testMatch: ['<rootDir>/tests/**/*.test.[jt]s?(x)'],
  transform: { '^.+\\.[cm]?[jt]sx?$': 'babel-jest' },
  transformIgnorePatterns: [],
  setupFilesAfterEnv: ['<rootDir>/tests/config/setup.cjs'],
  collectCoverageFrom: ['src/**/*.{js,jsx}'],
  coverageReporters: ['text', 'html', 'json-summary', 'lcov'],
  coverageThreshold: { global: { statements: 50, functions: 50, lines: 50 } },
  clearMocks: true,
  testTimeout: 15000,
};
