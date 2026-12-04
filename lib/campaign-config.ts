// Read from server routes, Server Components and Proxy at request time.
export function readCampaignConfig(env = process.env) {
  const hostname = env.BDM_DEMO_HOSTNAME;
  const password = env.BDM_DEMO_PASSWORD;
  const localDevelopment = env.NODE_ENV === 'development' && !env.VERCEL && !env.VERCEL_ENV && !hostname && !password;
  const mode = env.BDM_CAMPAIGN_MODE ?? (localDevelopment ? 'demo' : undefined);
  const payments = env.BDM_PAYMENTS_ENABLED ?? (localDevelopment ? 'false' : undefined);
  const hostedDemo = hostname && /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.vercel\.app|127\.0\.0\.1)$/.test(hostname)
    && password && /^[A-Za-z0-9_-]{32,128}$/.test(password);

  if (mode === 'demo' && payments === 'false') {
    if (hostedDemo) return { mode: 'demo', simulationEnabled: false, hostname, password } as const;
    if (localDevelopment) return { mode: 'demo', simulationEnabled: true } as const;
  }

  // Payment activation requires a verified integration in addition to configuration.
  return {
    mode: mode === 'live' && (payments === 'false' || payments === 'true') ? 'live' : 'unconfigured',
    simulationEnabled: false,
  } as const;
}
