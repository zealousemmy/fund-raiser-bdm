# Codex continuation instructions
Read README.md and docs/IMPLEMENTATION.md first. Keep this repository independent of the existing BDM WordPress repository. Do not modify production WordPress, DNS, payment settings or initiate live transactions without approval.

1. Install dependencies, review security advisories, generate lockfile, run typecheck/build/tests and fix issues.
2. Inspect official https://bibledavids.org/ and https://bibledavids.org/partner/?form=generalgiving and available local WordPress source/config in read-only mode. Identify actual provider, form IDs, confirmed payment lifecycle and campaign attribution. Do not print secrets or donor PII.
3. Study https://www.charitywater.org/ for editorial photography, hierarchy, whitespace and fundraising UX. Use genuine approved BDM assets, not generated imagery or copied Charity: Water brand assets. Replace placeholder wordmark with official logo. Verify copy and media permissions.
4. Refine responsive page, giving CTA, progress, recent gifts, FAQs, founder message (only if approved), and campaign share links. Keep mobile-first, accessible and restrained. Add ShadCN or animation packages only where justified.
5. Implement provider adapter only after verifying actual infrastructure. Keep checkout disabled until secure end-to-end integration works. Do not invent provider APIs. Use campaign-specific confirmed donations, verified offline receipts, deduplication, reversals and privacy-safe public feed. Implement admin authentication and role-based access before exposing write routes.
6. Test success, failure, pending, duplicate, refund, privacy and unavailable states. Browser-check desktop/mobile, then prepare a protected preview. No production release until approved.

Report exact findings, changed files, tests, screenshots where available, preview URL and unresolved blockers. Do not imply payment readiness if integration is incomplete.
