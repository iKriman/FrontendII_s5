module.exports = {
  testEnvironment: '<rootDir>/tests/config/browser-environment.cjs',
  testEnvironmentOptions: { url: 'http://localhost/' },
  testMatch: ['<rootDir>/tests/**/*.test.[jt]s?(x)'],
  transform: { '^.+\\.[cm]?[jt]sx?$': 'babel-jest' },
  transformIgnorePatterns: [],
  setupFilesAfterEnv: ['<rootDir>/tests/config/setup.cjs'],
  collectCoverageFrom: ['src/**/*.{js,jsx}'],
  coverageReporters: ['text', 'html', 'json-summary', 'lcov'],
  coverageThreshold: { global: { statements: 70, functions: 70, lines: 70 } },
  clearMocks: true,
  testTimeout: 15000,
};
