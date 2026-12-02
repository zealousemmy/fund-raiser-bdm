// Read only from server routes and Server Components at request time.
export function readCampaignConfig(env = process.env) {
  const mode = env.BDM_CAMPAIGN_MODE;
  const payments = env.BDM_PAYMENTS_ENABLED;
  const localDevelopment = env.NODE_ENV === 'development' && !env.VERCEL && !env.VERCEL_ENV;

  if (mode === 'demo' && payments === 'false' &&
      (env.VERCEL_ENV === 'preview' || localDevelopment)) {
    return { mode: 'demo', simulationEnabled: localDevelopment } as const;
  }

  // Payment activation requires a verified integration in addition to configuration.
  return {
    mode: mode === 'live' && (payments === 'false' || payments === 'true') ? 'live' : 'unconfigured',
    simulationEnabled: false,
  } as const;
}
