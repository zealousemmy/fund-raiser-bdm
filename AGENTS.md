# Codex continuation instructions
Read README.md and docs/IMPLEMENTATION.md first. Keep this repository independent of the existing BDM WordPress repository. Do not modify production WordPress, DNS, payment settings or initiate live transactions without approval.

1. Install dependencies, review security advisories, generate lockfile, run typecheck/build/tests and fix issues.
2. Inspect official https://bibledavids.org/ and https://bibledavids.org/partner/?form=generalgiving and available local WordPress source/config in read-only mode. Identify actual provider, form IDs, confirmed payment lifecycle and campaign attribution. Do not print secrets or donor PII.
3. Study https://www.charitywater.org/ for editorial photography, hierarchy, whitespace and fundraising UX. Use genuine approved BDM assets, not generated imagery or copied Charity: Water brand assets. Replace placeholder wordmark with official logo. Verify copy and media permissions.
4. Refine responsive page, giving CTA, progress, recent gifts, FAQs, founder message (only if approved), and campaign share links. Keep mobile-first, accessible and restrained. Add ShadCN or animation packages only where justified.
5. Implement provider adapter only after verifying actual infrastructure. Keep checkout disabled until secure end-to-end integration works. Do not invent provider APIs. Use campaign-specific confirmed donations, verified offline receipts, deduplication, reversals and privacy-safe public feed. Implement admin authentication and role-based access before exposing write routes.
6. Test success, failure, pending, duplicate, refund, privacy and unavailable states. Browser-check desktop/mobile, then prepare a protected preview. No production release until approved.

Report exact findings, changed files, tests, screenshots where available, preview URL and unresolved blockers. Do not imply payment readiness if integration is incomplete.

## Vercel review and launch

Set server-side `BDM_CAMPAIGN_MODE=demo` and `BDM_PAYMENTS_ENABLED=false` only in local development and the protected Vercel Preview environment. Enable Vercel system environment variables and enforce Vercel Authentication before deploying. Verify the signed-out access gate and the signed-in campaign page and API before reporting deployment complete. Developer gift simulation is local-only. Production must use `BDM_CAMPAIGN_MODE=live` and retain `BDM_PAYMENTS_ENABLED=false` pending verified integration and approval. Follow the official launch checklist in README.md before connecting the giving subdomain or releasing production.
