import { loadRuntime } from './generated/runtime-loader.js';

const root = window.QuietLedger = window.QuietLedger || {};
document.documentElement.dataset.appBoot = 'loading';

try {
  await loadRuntime();
  if (!root.shell?.start) throw new Error('Application shell did not register a startup entry point.');
  await root.shell.start();
  if (!document.body?.dataset.route) throw new Error('Application shell did not activate an initial route.');
  document.documentElement.dataset.appBoot = 'ready';
  window.dispatchEvent(new CustomEvent('quietledger:boot-complete', {
    detail: Object.freeze({ version: root.buildInfo?.version || '0.91' })
  }));
} catch (error) {
  document.documentElement.dataset.appBoot = 'failed';
  console.error('[Quiet Ledger] Application bootstrap failed.', error);
  const fatal = document.getElementById('error');
  if (fatal) {
    fatal.hidden = false;
    const body = fatal.querySelector('span');
    if (body) body.textContent = 'The application runtime could not finish loading. Check the console and reload after correcting the failed module.';
  }
  throw error;
}
