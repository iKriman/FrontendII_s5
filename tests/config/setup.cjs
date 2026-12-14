if (typeof document !== 'undefined') {
  require('@testing-library/jest-dom');
  HTMLElement.prototype.scrollIntoView = jest.fn();
}
if (typeof window !== 'undefined') window.scrollTo = jest.fn();
