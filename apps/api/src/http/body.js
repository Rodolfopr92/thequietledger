import { HttpError } from './errors.js';

export const DEFAULT_MAX_BODY_BYTES = 1024 * 1024;

export async function readJson(request, { maxBytes = DEFAULT_MAX_BODY_BYTES } = {}) {
  let bytes = 0;
  const chunks = [];
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > maxBytes) throw new HttpError(413, `Request body exceeds ${maxBytes} bytes.`, 'PAYLOAD_TOO_LARGE');
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new HttpError(400, 'Request body is not valid JSON.', 'INVALID_JSON'); }
}

export function decodePathSegment(value) {
  try { return decodeURIComponent(value); }
  catch { throw new HttpError(400, 'Malformed URL component.', 'INVALID_PATH'); }
}
