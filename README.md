# BDM Giving

Independent development preview for Bible Davids Ministries’ proposed $50,000 USD fundraising campaign.

## Run locally

Requires Node 22.18 or later in the Node 22 line and npm.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000 on the machine running the server.

Copy `.env.example` to `.env.local` to enable demonstrations. Local development includes a tab-scoped **Simulate a fictional $125 gift** control. Try it on page two to verify that the historical page stays in place. Run `npm test`, `npm run typecheck`, `npm run build`, and `npm audit` before staging.

## Campaign configuration

| Environment | `BDM_CAMPAIGN_MODE` | `BDM_PAYMENTS_ENABLED` |
| --- | --- | --- |
| Local development or protected Vercel Preview | `demo` | `false` |
| Approved production | `live` | `false` until the payment integration is implemented and approved |

Use server-side variables. Demo requires the exact value `false` and either local development or the Vercel-provided `VERCEL_ENV=preview`. The donation simulation control and its query parameters are active only in local development. Production rejects demo mode even when both application variables are set to the demo values. Missing or invalid settings show unavailable totals and disable checkout. Live mode reads only the verified adapter, which currently has no source. Every current build keeps real payments disabled.

To exercise a production build on loopback with the Preview runtime settings:

```sh
npm run build
VERCEL=1 VERCEL_ENV=preview BDM_CAMPAIGN_MODE=demo BDM_PAYMENTS_ENABLED=false npm start -- --hostname 127.0.0.1
```

Check `/api/campaign` for a 5,000,000-cent goal, 2,845,000 cents raised, 186 contributions and six fictional gifts on its first page. Check page two and the checkout. Repeat with `BDM_CAMPAIGN_MODE=live`, with the campaign variables absent, and with `VERCEL_ENV=production` and the demo variables. In each of those cases the current adapter returns null totals and an empty feed, and `/api/health` reports payments disabled. Remove any local dotenv overrides when testing missing configuration.

## Protected Vercel preview

1. Push to the dedicated private GitHub repository. Use a review branch when Git deployment is enabled. Import or link the existing dedicated Vercel project with the Next.js preset and Node 22.x. Keep the first deployment in the Preview environment.
2. Before deploying, enable **Vercel Authentication** with **Standard Protection** under Deployment Protection. Give ministry reviewers authorized access. Keep the official giving domain disconnected.
3. Enable **Automatically expose System Environment Variables**. Set `BDM_CAMPAIGN_MODE=demo` and `BDM_PAYMENTS_ENABLED=false` in **Preview** only. Vercel sets `VERCEL_ENV` automatically.
4. Deploy the review branch as Preview, or use `vercel deploy` from the linked checkout. Verify that signed-out requests to both `/` and `/api/campaign` require authentication. Then verify the website and API as an authorized reviewer. Check the robots header, counters, progress bar, contributor pagination, anonymous gifts, carousels, navigation, checkout, photography and social links on desktop and mobile. Test checkout through the local review confirmation.
5. Record the reviewed commit and preview URL. Read the [Vercel Deployment Protection documentation](https://vercel.com/docs/deployment-protection) and [Preview environment documentation](https://vercel.com/docs/environment-variables/manage-across-environments) for platform setup.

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
