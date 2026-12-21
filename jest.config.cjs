module.exports = {
  testEnvironment: '<rootDir>/tests/environment.cjs',
  testEnvironmentOptions: { url: 'http://localhost/' },
  transform: { '^.+\\.[cm]?[jt]sx?$': 'babel-jest' },
  transformIgnorePatterns: [],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.cjs'],
  collectCoverageFrom: ['src/**/*.{js,jsx}'],
  coverageReporters: ['text', 'html', 'json-summary'],
  coverageThreshold: { global: { statements: 90, functions: 90, lines: 90 } },
  testTimeout: 15000,
};
