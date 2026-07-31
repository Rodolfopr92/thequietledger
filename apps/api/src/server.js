import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { problem, ValidationError } from '../../../packages/validation/src/index.js';
import { createApplicationRouter } from './app.js';
import { InMemoryState } from './adapters/in-memory-state.js';
import { readJson } from './http/body.js';
import { HttpError } from './http/errors.js';
import { applyCors, sendJson, sendNoContent } from './http/response.js';
import { assertStateStore } from './ports/state-store.js';

export function createQuietLedgerApi({
  state = new InMemoryState(),
  allowedOrigins = new Set(['http://127.0.0.1:8000', 'http://localhost:8000']),
  router = createApplicationRouter()
} = {}) {
  assertStateStore(state);
  const server = http.createServer(async (request, response) => {
    const requestId = String(request.headers['x-quiet-ledger-request-id'] || randomUUID());
    applyCors(request, response, allowedOrigins);
    if (request.method === 'OPTIONS') {
      response.writeHead(204, { 'X-Quiet-Ledger-Request-Id': requestId });
      response.end();
      return;
    }
    const url = new URL(request.url || '/', 'http://quiet-ledger.local');
    const context = {
      request,
      response,
      requestId,
      url,
      state,
      send: (status, payload, headers) => sendJson(response, status, payload, requestId, headers),
      noContent: () => sendNoContent(response, requestId),
      readBody: options => readJson(request, options)
    };
    try {
      await router.dispatch(context);
    } catch (error) {
      const normalized = error instanceof HttpError
        ? error
        : error instanceof ValidationError
          ? new HttpError(400, error.message, 'CONTRACT_VIOLATION', { contract: error.contract })
          : new HttpError(500, 'Internal server error.', 'INTERNAL_ERROR');
      if (normalized.status >= 500) console.error('[Quiet Ledger API]', requestId, error);
      sendJson(response, normalized.status, {
        ...problem(normalized.message, normalized.code, normalized.details),
        requestId
      }, requestId);
    }
  });
  return Object.freeze({ server, state, router });
}

export async function startQuietLedgerApi({
  host = process.env.QL_API_HOST || '127.0.0.1',
  port = Number(process.env.QL_API_PORT || 8787)
} = {}) {
  const application = createQuietLedgerApi();
  await new Promise((resolve, reject) => {
    application.server.once('error', reject);
    application.server.listen(port, host, resolve);
  });
  const address = application.server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  console.log(`Quiet Ledger development API listening at http://${host}:${actualPort}/api`);
  return application;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const application = await startQuietLedgerApi();
  const shutdown = signal => {
    console.log(`\n${signal}: closing Quiet Ledger development API.`);
    application.server.close(() => process.exit(0));
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}
