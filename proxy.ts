import { NextResponse, type NextRequest } from 'next/server';
import { readCampaignConfig } from './lib/campaign-config';
import { checkDemoAccess } from './lib/demo-access';

export function proxy(request: NextRequest) {
  const config = readCampaignConfig();
  if (config.mode !== 'demo' || config.simulationEnabled) return NextResponse.next();

  const denied = checkDemoAccess(request, config);
  if (denied) return denied;

  const response = NextResponse.next();
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}
