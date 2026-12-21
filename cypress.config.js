import { defineConfig } from 'cypress';
import coverageLib from 'istanbul-lib-coverage';
import libReport from 'istanbul-lib-report';
import reports from 'istanbul-reports';
import fs from 'node:fs';
const map = coverageLib.createCoverageMap({});
export default defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:5173',
    supportFile: false,
    setupNodeEvents(on) {
      on('task', {
        coverage(data) {
          if (data) map.merge(data);
          return null;
        },
      });
      on('after:run', () => {
        fs.mkdirSync('coverage-e2e', { recursive: true });
        const ctx = libReport.createContext({ dir: 'coverage-e2e', coverageMap: map });
        for (const type of ['html', 'text', 'json-summary']) reports.create(type).execute(ctx);
        const summary = map.getCoverageSummary().toJSON();
        if (!map.files().length || summary.lines.pct <= 50)
          throw new Error('Cobertura E2E de líneas debe superar 50%');
      });
    },
  },
  video: false,
  screenshotOnRunFailure: true,
});
