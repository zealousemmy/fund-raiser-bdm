# BDM Giving

Independent development preview for Bible Davids Ministries’ proposed **1 Million Souls 2027** mission and $250,000 USD Mission Seed Campaign. See the [Version 2 review notes](docs/VERSION-2.md) for the creative direction, asset sources and approval dependencies.

## Run locally

Requires Node 22.18 or later in the Node 22 line and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000 or http://127.0.0.1:3000. Use the port printed by Next.js if it selects a different one.

Local `npm run dev` automatically serves fictional campaign figures and checkout on loopback. An environment file is optional. To exercise live mode locally, set `BDM_CAMPAIGN_MODE=live` in `.env.local` and restart. Explicit settings override the defaults, including values already loaded from `.env`. Local development includes a tab-scoped **Simulate a fictional $125 gift** control. Try it on page two to verify that the historical page stays in place. Run `npm test`, `npm run typecheck`, `npm run build`, and `npm audit` before staging.

## Campaign configuration

| Server-side variable | Dedicated Vercel demo project | Official live project before payment approval |
| --- | --- | --- |
| `BDM_CAMPAIGN_MODE` | `demo` | `live` |
| `BDM_PAYMENTS_ENABLED` | `false` | `false` |
| `BDM_DEMO_HOSTNAME` | `fundraiser-bdm-host.vercel.app` | Unset |
| `BDM_DEMO_PASSWORD` | Generate a fresh secret with `openssl rand -hex 32` | Unset |

The hosted demo is independent of `VERCEL_ENV` and works in either Vercel Preview or Production on the dedicated review project. Set all four variables in the Vercel environment that serves the exact configured hostname. Demo hostnames must be a single project hostname under `.vercel.app` or `127.0.0.1` for local production tests. Hosted demo requests to other hosts return 404. Use the username `leadership` with the generated password and share it privately with reviewers. Use HTTPS on Vercel. Rotate the shared password after the review. Missing or invalid hosted settings keep fictional records and checkout unavailable. Live mode uses the verified adapter only, which currently has no connected source.

The automatic demo defaults apply only to development outside Vercel without hosted demo credentials. To test a production build locally, run `npm run build`, set the two demo campaign variables, set `BDM_DEMO_HOSTNAME=127.0.0.1` and export a throwaway generated `BDM_DEMO_PASSWORD`, then run `npm start -- --hostname 127.0.0.1`. Local gift simulation is available only in development without hosted credentials.

## Protected Vercel review

1. Use the dedicated review project and its Vercel hostname. Keep Vercel Deployment Protection enabled where available and keep the official giving domain disconnected. The app itself requires authentication on the configured demo hostname.
2. Set the four demo values above in the environment serving `fundraiser-bdm-host.vercel.app`. Use Production scope if that alias serves a Production deployment of the review project. Use Preview scope for a Preview deployment and substitute its exact hostname. Redeploy after setting the variables.
3. Verify signed-out requests to `/` and `/api/campaign` are blocked. Sign in and check the demo labels, $250,000 goal, $68,450 raised, 27.38% funded, 186 fictional contributions and $181,550 remaining. Verify pagination, animations, checkout and carousels on desktop and mobile.
4. Keep the official campaign on a separate live project with the live settings above. The review deployment cannot serve demo content on the official custom giving domain.

## Official launch checklist

- Approve campaign content, photography, branding and privacy notice.
- Confirm the provider campaign ID and attribution. Reconcile confirmed donations, verified offline receipts, refunds and disputes. Test duplicate handling, pending and failed payments, receipt delivery and donor privacy in the provider sandbox.
- Implement authenticated, role-restricted administration and complete financial and technical sign-off.
- Configure Production for `live` and verify the production candidate contains no fictional records. Keep payments disabled until the verified integration has explicit approval.
- Obtain separate production release and DNS approval before connecting the official giving subdomain. Review indexing policy at launch.

## Routes

- `/` Campaign landing page, progress, recent activity, initiatives, giving status, FAQ and sharing.
- `/checkout?amount=100.00` Demo checkout with fixed sample donor details and public-display preferences.
- `/live` Fundraising display with full-screen control where supported.
- `/privacy` Development preview privacy notice.
- `/api/campaign` No-cache snapshot with six public gifts per page. Totals are unknown until a verified source is connected.
- `/api/health` Application health and payment integration status.

Real checkout is disabled. The ledger projection is tested with synthetic records. No provider adapter, storage, donor collection, or administrative write routes are active. See [implementation notes](docs/IMPLEMENTATION.md) for payment findings and launch requirements.
