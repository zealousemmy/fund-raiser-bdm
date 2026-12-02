# BDM Giving

Independent development preview for Bible Davids Ministries’ proposed $50,000 USD fundraising campaign.

## Run locally

Requires Node 22.18 or later in the Node 22 line and npm.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000 on the machine running the server.

To review fictional campaign activity, run `BDM_DEMO=1 npm run dev -- --hostname 127.0.0.1` instead. The flag is ignored in production. Use **Simulate a fictional $125 gift** in Recent Contributions to test a live update. Try it while viewing page two to verify the historical page stays in place. Simulation is scoped to the current tab and resets on reload. The loopback binding keeps this development preview on that machine. Run `npm test`, `npm run typecheck`, `npm run build`, and `npm audit` before staging.

## Routes

- `/` Campaign landing page, progress, recent activity, initiatives, giving status, FAQ and sharing.
- `/checkout?amount=100.00` Local checkout preview with donor information and public-display preferences.
- `/live` Fundraising display with full-screen control where supported.
- `/privacy` Development preview privacy notice.
- `/api/campaign` No-cache snapshot with six public gifts per page. Totals are unknown until a verified source is connected.
- `/api/health` Application health and payment integration status.

Checkout is disabled. The ledger projection is tested with synthetic records. No provider adapter, storage, donor collection, or administrative write routes are active. See [implementation notes](docs/IMPLEMENTATION.md) for payment findings and launch requirements.
