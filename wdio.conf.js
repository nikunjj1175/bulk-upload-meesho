import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

export const config = {
  runner: 'local',
  specs: ['./test/features/**/*.feature'],
  exclude: [],
  maxInstances: 1,
  capabilities: [
    {
      browserName: 'chrome',
      'goog:chromeOptions': {
        // Headed by default (no --headless). Watch automation in Chrome window.
        args: ['--start-maximized', '--disable-notifications'],
      },
    },
  ],
  logLevel: 'warn',
  logLevels: {
    webdriver: 'warn',
    webdriverio: 'warn',
    '@wdio/local-runner': 'warn',
  },
  bail: 0,
  waitforTimeout: Number(process.env.WDIO_TIMEOUT) || 30000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 5,
  framework: 'cucumber',
  reporters: ['spec'],
  cucumberOpts: {
    require: ['./test/step-definitions/**/*.js'],
    backtrace: true,
    dryRun: false,
    failFast: false,
    snippets: true,
    source: true,
    strict: false,
    tagExpression: '',
    timeout: Number(process.env.TEST_TIMEOUT) || 300000,
    ignoreUndefinedDefinitions: false,
    scenarioLevelReporter: false,
    order: 'defined',
  },
};
