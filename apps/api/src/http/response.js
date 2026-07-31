export function sendJson(response, status, payload, requestId, headers = {}) {
  const body = `${JSON.stringify(payload)}\n`;
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Quiet-Ledger-Request-Id': requestId,
    ...headers
  });
  response.end(body);
}

export function sendNoContent(response, requestId) {
  response.writeHead(204, { 'X-Quiet-Ledger-Request-Id': requestId });
  response.end();
}

export function applyCors(request, response, allowedOrigins) {
  const origin = request.headers.origin;
  if (!origin || (!allowedOrigins.has(origin) && !allowedOrigins.has('*'))) return;
  response.setHeader('Access-Control-Allow-Origin', origin);
  response.setHeader('Vary', 'Origin');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Quiet-Ledger-Request-Id');
  response.setHeader('Access-Control-Allow-Methods', 'GET, PUT, DELETE, OPTIONS');
}
