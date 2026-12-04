import { createHash, timingSafeEqual } from 'node:crypto';
import { readCampaignConfig } from './campaign-config.ts';

function digest(value: string) {
  return createHash('sha256').update(value).digest();
}

export function checkDemoAccess(request: Request, config: ReturnType<typeof readCampaignConfig>) {
  if (config.mode !== 'demo') return null;

  const headers = {
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
  };
  const host = request.headers.get('host')?.toLowerCase();
  if (config.simulationEnabled) {
    return /^(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(host ?? '')
      ? null
      : new Response('Not found', { status: 404, headers });
  }
  const allowedHost = config.hostname === '127.0.0.1'
    ? host?.replace(/:\d+$/, '') === config.hostname
    : host === config.hostname;
  if (!allowedHost) return new Response('Not found', { status: 404, headers });

  const authorization = request.headers.get('authorization') ?? '';
  const expected = Buffer.from(`leadership:${config.password}`).toString('base64');
  const match = /^Basic ([A-Za-z0-9+/=]+)$/i.exec(authorization);
  if (match && timingSafeEqual(digest(match[1]), digest(expected))) return null;

  return new Response('Demonstration sign-in required', {
    status: 401,
    headers: { ...headers, 'WWW-Authenticate': 'Basic realm="BDM Giving demonstration", charset="UTF-8"' },
  });
}
