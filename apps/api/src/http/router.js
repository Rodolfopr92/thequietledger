import { decodePathSegment } from './body.js';
import { HttpError } from './errors.js';

function compile(pattern) {
  const keys = [];
  const source = pattern
    .replace(/\/$/, '')
    .split('/')
    .map(part => {
      if (!part.startsWith(':')) return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      keys.push(part.slice(1));
      return '([^/]+)';
    })
    .join('/');
  return { keys, regexp: new RegExp(`^${source || '/'}$`) };
}

export class Router {
  constructor({ prefix = '' } = {}) {
    this.prefix = prefix.replace(/\/$/, '');
    this.routes = [];
  }

  register(method, pattern, handler) {
    if (typeof handler !== 'function') throw new TypeError('Route handler must be a function.');
    const fullPattern = `${this.prefix}${pattern}` || '/';
    const compiled = compile(fullPattern);
    this.routes.push(Object.freeze({ method: method.toUpperCase(), pattern: fullPattern, handler, ...compiled }));
    return this;
  }

  get(pattern, handler) { return this.register('GET', pattern, handler); }
  put(pattern, handler) { return this.register('PUT', pattern, handler); }
  delete(pattern, handler) { return this.register('DELETE', pattern, handler); }

  async dispatch(context) {
    const method = context.request.method || 'GET';
    const pathname = context.url.pathname.replace(/\/$/, '') || '/';
    for (const route of this.routes) {
      if (route.method !== method) continue;
      const match = pathname.match(route.regexp);
      if (!match) continue;
      const params = Object.fromEntries(route.keys.map((key, index) => [key, decodePathSegment(match[index + 1])]));
      return route.handler(Object.freeze({ ...context, params }));
    }
    throw new HttpError(404, 'Endpoint not found.', 'NOT_FOUND');
  }
}
