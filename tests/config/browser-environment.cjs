const { TestEnvironment } = require('jest-environment-jsdom');
// MSW 2 necesita las APIs web nativas de Node, no disponibles en jsdom.
const names = [
  'TextEncoder', 'TextDecoder', 'ReadableStream', 'WritableStream',
  'TransformStream', 'BroadcastChannel', 'MessageChannel', 'MessagePort',
  'fetch', 'Request', 'Response', 'Headers', 'FormData', 'Blob', 'File',
  'AbortController', 'AbortSignal', 'structuredClone', 'setImmediate', 'clearImmediate',
];
const native = Object.fromEntries(names.map((name) => [name, globalThis[name]]));
module.exports = class BrowserEnvironment extends TestEnvironment {
  constructor(config, context) {
    super(config, context);
    for (const [name, value] of Object.entries(native)) {
      if (value !== undefined) Object.defineProperty(this.global, name, {
        value, writable: true, configurable: true,
      });
    }
    this.customExportConditions = ['node', 'node-addons'];
  }
};
