# MVP implementation contract

## Campaign
The campaign goal is 25,000,000 USD cents, configured in `lib/campaign.ts`. General ministry support includes Feed the Nations, Supernatural Television, Hotspot discipleship and its app, ministry applications, digital infrastructure, outreach and operations. Do not invent allocations, donor counts, impact metrics, tax claims, dates or urgency. Confirm public copy with ministry.

## Proposed architecture
Next.js standalone on Vercel, give.bibledavids.org via Cloudflare after approval. MongoDB Atlas is proposed but not connected. Prefer existing authoritative provider records; if WordPress must bridge, make a separate minimal plugin with authenticated server-to-server requests, not theme edits. If provider supports campaign-specific hosted checkout, use it. Otherwise report dependency and do not enable giving.

## Financial data model (proposed)
Campaign: id, slug, goalCents, currency, state, content. Gift: campaignId, provider, providerTransactionId, currency, grossCents, refundedCents, confirmedAt, paymentStatus, publicName, nameConsent, amountConsent, publicFeedConsent, publicId. Use integer amounts and a unique provider/transaction key. Store only necessary private data, restrict access. Webhook events have unique event IDs and signature verification. Offline gifts require finance authorization, evidence of receipt and unique reference; keep audit logs. Do not expose private fields or internal transaction IDs in public responses. No non-USD total without approved conversion policy. Reconcile provider totals, refund amounts and reversals, and avoid counting test, historical, pending or unrelated gifts.

Public API contract is in lib/campaign.ts. Return null totals when unknown or unavailable; zero only when an authoritative configured source confirms no gifts. Display status honestly, include public gift time when consent permits, cap page size. Poll every 10 seconds with no cache; use rate limiting and backoff as appropriate. Keep donor display opt-in by default, separate amount and name consent. No public email or full payment reference.

## Launch gate
- Approved campaign content, logo, photos and privacy notice.
- Confirmed payment provider and campaign attribution.
- Checkout confirmation, receipts and refund behavior tested in sandbox.
- Server-side admin authentication, authorization, CSRF protection and audit logging.
- Duplicate and replay protection, privacy tests, reconciliation tests.
- Build/typecheck, responsive browser checks and accessibility review.
- Private staging preview; no indexation or public giving before sign-off.
- Explicit production deployment and DNS approval.

## Read-only audit findings

- The official [BDM partnership page](https://bibledavids.org/partner/?form=generalgiving) presents the existing general-giving journey and lists separate payment options such as PayPal, Zelle, Cash App, Venmo, Interac, check and text giving.
- The adjacent BDM redesign theme loads Fundraise Up’s JavaScript in `functions.php`. The current local `page-partner.php` embeds the `XYJWWFHT` element anchor. The header, footer and give template use `form=generalgiving`. Neither browser-facing reference establishes the campaign ID for the proposed fundraiser. The available local WordPress fixture has FormCraft and maintenance plugins. It does not establish the production plugin inventory.
- BDM’s connected gateways, dashboard campaign mapping, sandbox credentials, receipts and live payment outcomes remain unverified. No production configuration was changed and no payment was attempted.
- [Fundraise Up’s REST API](https://api.fundraiseup.com/v1/docs/) documents campaign records and donation retrieval. [Webhooks](https://fundraiseup.com/docs/webhooks/) provide signed delivery. [Event types](https://fundraiseup.com/support/api-event-types/) include success, failure, pending, refunds and disputes. [Partial refunds](https://fundraiseup.com/support/partial-refund/) can leave the donation marked succeeded while its refund amount changes. Reconciliation must read both status and refund amount.

## Integration design

Use a dedicated Fundraise Up hosted campaign and record its verified provider campaign ID. Test campaign attribution and receipts in the provider’s test mode before exposing the URL. The independent app can receive signed events and retrieve authoritative donation records directly. A WordPress bridge is only needed if dashboard access or the provider’s supported integration proves insufficient.

Persist event IDs uniquely and acknowledge deliveries only after durable receipt. Re-fetch the authoritative transaction when an event arrives and atomically upsert on source and transaction ID. Reconcile periodically against a campaign-scoped API export or finance report to catch missed, out-of-order, partially refunded and disputed transactions. Publish snapshots only after reconciliation confirms source coverage. Offline gifts require a verified receipt and a unique deposit or receipt reference. Choose one authoritative entry path per receipt to prevent double counting provider imports and local records.

Use the ministry’s identity provider with MFA. Authorize finance and read-only audit roles on the server before exposing administrative routes. Protect browser writes against CSRF. Require finance approval for offline receipts and reversals. Record actor, timestamp, action, record key and before/after financial fields in an append-only audit log. Store evidence in restricted storage and keep donor details out of public IDs, logs and responses.

`lib/ledger.ts` projects reconciled records only. It rejects conflicting duplicates, excludes non-campaign and ineligible records, reports net contributions, and publishes up to eight opted-in entries with separate name, amount and time choices. The public API remains fail-closed pending the provider and storage integration.

## Brand and asset review

- [BDM’s homepage](https://bibledavids.org/) and [TV page](https://bibledavids.org/tv/) establish the ministry’s language around the Gospel, compassionate outreach, global broadcasting and Hotspot discipleship. The local theme uses Arial and Georgia, a white header, and a WordPress-managed custom logo. The captured staging HTML identifies a logo candidate. The production logo file and its approval for this campaign still need confirmation.
- [Charity: Water](https://www.charitywater.org/) informed the placement of a clear primary action near the opening story, large documentary imagery, generous space and distinct impact and giving sections. The preview uses its own type scale, palette and composition.
- The hero uses a ministry event photograph from an adjacent BDM WordPress preview fixture. The Feed the Nations image URL comes from the official theme’s outreach template. Both need campaign-use approval. The outreach image was not independently verified from this runtime. The campaign name, burgundy and gold accents, editorial copy, image treatments and proposed share destination are draft choices. A founder message awaits an approved recording or statement.

## Editorial redesign and asset inventory

The homepage uses a continuous photographic hero with a compact USD giving form, followed by a campaign progress strip, an editorial mission story, seven initiative cards, a charcoal contribution section and a closing invitation. The typography uses the BDM theme’s Georgia and Arial combination. White, cream, charcoal and gold are the proposed campaign palette.

| Location | Asset and provenance |
|---|---|
| Hero desktop and mobile | WebP derivatives of `../../images/NOG-907.jpg`, the local BDM event photography collection. |
| Mission story | WebP derivative of `../../images/NOG-635.jpg`, BDM event photography. |
| Supernatural Television card | WebP derivative of `../../images/NOTG-60.jpg`. The photograph depicts teaching at a ministry event. |
| Global outreach and ministry operations cards | WebP derivatives of `../../images/NOTG-07.jpg` and `../../images/NOTG-56.jpg`, BDM event photography. |
| Closing invitation | `bdm-gathering.jpg`, from the local BDM WordPress preview fixture’s `ministry-hero.jpg`. |
| Feed the Nations | `https://bibledavids.org/wp-content/uploads/2023/09/feedthenation.webp`, referenced by the BDM theme’s outreach template. Availability and campaign-use clearance are pending. |
| Header and footer | Typeset ministry name. The staging WordPress custom logo asset was identified, but the file was unavailable from this environment and its production identity is unverified. |
| Hotspot and apps | The Hotspot gathering photograph, Hotspot App screenshot and BDM ministry app screenshot await verified assets. These three cards use text treatments. |
| Founder message | A campaign-approved statement or recording is needed. |

The footer links to the Facebook, Instagram and YouTube accounts published in the BDM theme and on the official homepage. The event photographs are authentic ministry imagery. Campaign reuse clearance remains pending.

Local development defaults to demo mode on loopback. A hosted demo requires server-side `BDM_CAMPAIGN_MODE=demo`, `BDM_PAYMENTS_ENABLED=false`, its exact Vercel hostname and a generated secret as documented in README.md. App-level authentication covers the site and API independently of the deployment target. The official custom domain cannot serve demo records. The 186 deterministic fictional gifts total $68,450. Developer gift simulation is restricted to local development. Both metrics and the donation feed carry demo labels. Checkout uses fixed sample donor details and keeps interactions in the browser.
