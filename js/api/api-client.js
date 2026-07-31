(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};

  class ApiError extends Error {
    constructor(message, { status = 0, code = 'API_ERROR', details = null, cause = null } = {}) {
      super(message, cause ? { cause } : undefined);
      this.name = 'ApiError';
      this.status = status;
      this.code = code;
      this.details = details;
    }
  }

  class ApiClient {
    constructor({ baseUrl, timeoutMs = 8000, fetchImpl = window.fetch.bind(window) }) {
      this.baseUrl = String(baseUrl || '').replace(/\/$/, '');
      this.timeoutMs = timeoutMs;
      this.fetchImpl = fetchImpl;
    }

    resolve(pathname) {
      const path = String(pathname || '');
      if (/^https?:\/\//i.test(path)) return path;
      return `${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
    }

    async request(pathname, options = {}) {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort('timeout'), this.timeoutMs);
      const externalSignal = options.signal;
      const abortFromExternal = () => controller.abort(externalSignal?.reason || 'aborted');
      externalSignal?.addEventListener?.('abort', abortFromExternal, { once: true });

      const requestId = globalThis.crypto?.randomUUID?.() || `ql-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      const headers = new Headers(options.headers || {});
      headers.set('Accept', 'application/json');
      headers.set('X-Quiet-Ledger-Request-Id', requestId);

      let body = options.body;
      if (body != null && !(body instanceof FormData) && typeof body !== 'string') {
        headers.set('Content-Type', 'application/json');
        body = JSON.stringify(body);
      }

      try {
        const response = await this.fetchImpl(this.resolve(pathname), {
          ...options,
          headers,
          body,
          signal: controller.signal
        });
        const contentType = response.headers.get('content-type') || '';
        const payload = contentType.includes('application/json')
          ? await response.json()
          : await response.text();

        if (!response.ok) {
          const message = payload?.message || payload?.error || `Request failed with status ${response.status}.`;
          throw new ApiError(message, {
            status: response.status,
            code: payload?.code || 'HTTP_ERROR',
            details: payload
          });
        }
        return payload;
      } catch (error) {
        if (error instanceof ApiError) throw error;
        if (controller.signal.aborted) {
          throw new ApiError('The request was cancelled or timed out.', {
            code: controller.signal.reason === 'timeout' ? 'TIMEOUT' : 'ABORTED',
            cause: error
          });
        }
        throw new ApiError('The backend could not be reached.', { code: 'NETWORK_ERROR', cause: error });
      } finally {
        window.clearTimeout(timeout);
        externalSignal?.removeEventListener?.('abort', abortFromExternal);
      }
    }

    get(pathname, options = {}) { return this.request(pathname, { ...options, method: 'GET' }); }
    post(pathname, body, options = {}) { return this.request(pathname, { ...options, method: 'POST', body }); }
    put(pathname, body, options = {}) { return this.request(pathname, { ...options, method: 'PUT', body }); }
    delete(pathname, options = {}) { return this.request(pathname, { ...options, method: 'DELETE' }); }
  }

  root.api = Object.freeze({ ApiClient, ApiError });
})();
