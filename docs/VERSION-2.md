# 1 Million Souls 2027
## Creative and communication direction

The homepage opens with the Great Commission and the proposed 2027 vision. Documentary event photography establishes the ministry’s identity and introduces Apostle Bible Davids. Five mission initiatives connect public evangelism and media with practical care and follow-up discipleship. The proposed roadmap and seed requirement follow this explanation. The compact giving form remains accessible from the opening navigation and hero. Financial progress has its own reporting section.

The palette is warm ivory, charcoal and gold for the campaign. The official logo keeps its original colours. BDM’s production stylesheet uses Arial and Georgia and defines red `#d91d25`, navy `#0c1833` and dark `#11131a`. The campaign combines Arial display typography with Georgia editorial headings.

## References reviewed

- [Bible Davids Ministries](https://bibledavids.org/) supplied the official logo, language, contacts, social links and links to active ministries.
- The [existing review site](https://fundraiser-bdm-host.vercel.app/) returned HTTP 401 signed out. The repository’s clean `web-v2` baseline at `f9a4e80` provided the full existing implementation.
- [Eagle Cathedral](https://www.canva.com/design/DAGW27bljBY/kpQqVgP4d8xsthjsXlKPwA/view) was read through Canva, including text across all 13 pages. It establishes the spiritual mandate before describing the facility’s practical uses, phases and funding. Personal praise reports and a thank-you invitation support the ask. This campaign uses the mandate → work → phases → financial need → participation sequence. The original property, targets, tiers, dates, gifts and testimony text belong to the earlier initiative.
- [Charity: Water](https://www.charitywater.org/) informed the separation of story, stewardship and giving mechanics. [Christ for all Nations](https://www.cfan.eu/christ-for-all-nations-daniel-kolenda/) informed the description of outreach alongside training and field reporting. The [Billy Graham Evangelistic Association](https://billygraham.org/articles/3-keys-to-sharing-your-faith) provided a reference for clear Gospel language, practical participation and personal testimony.

## Asset and content inventory

The preview uses authentic source imagery. Production reuse clearance for the campaign, including any necessary subject releases, is pending.

| Placement or subject | Source | Review status |
| --- | --- | --- |
| Header and footer logo | [Official homepage WordPress custom logo](https://bibledavids.org/wp-content/uploads/2026/11/cropped-bdm-logo-new.png) | Official identity verified. Local PNG resized for delivery. |
| Hero desktop and mobile | Local BDM event photo `../../images/NOG-907.jpg` | Authentic event photograph from the baseline. Campaign reuse pending. |
| Hero alternative and evangelism | Local BDM event photo `../../images/NOTG-07.jpg` | Authentic gathering photography. Used in strategy. Campaign reuse pending. |
| Founder | Local BDM event photo `../../images/NOTG-60.jpg` and [official founder profile](https://bibledavids.org/apostle-bible-davids/) | Authentic teaching photograph. Campaign reuse pending. Founder campaign recording and quotation await approval. |
| Supernatural Television | [Official homepage television-section photograph](https://bibledavids.org/wp-content/uploads/2023/11/Healing-and-Deliverance.jpg) | Published ministry photograph, verified visually. Campaign reuse pending. |
| Feed the Nations | [Official WordPress image](https://bibledavids.org/wp-content/uploads/2023/09/feedthenation.webp) | Visually verified food distribution photo. Campaign reuse pending. |
| Hotspot | [Official locator linked by BDM](https://supernaturalnation.com/slc-locations/) | Ministry programme link verified on the official homepage. Campaign photography pending. |
| BDM and Hotspot apps | Campaign brief | Product scope and release status need confirmation. Obtain genuine approved screenshots. |
| Praise reports | Eagle Cathedral Canva and [official BDM testimony page](https://bibledavids.org/miracle/) | Canva wording and attributions for Nashone M., Rachel R. and Alessandra V. reviewed. Written reuse and footage permissions are pending. Preview links to published BDM reports and has no attributed campaign quotations. |
| Prayer-story photograph | Local BDM event photo `../../images/NOG-635.jpg` | General ministry photograph. It does not illustrate an attributed report. Campaign reuse pending. |
| Closing photograph | BDM WordPress preview fixture `ministry-hero.jpg` | Existing local ministry photograph. Campaign reuse pending. |
| Contact and social | Official homepage and [contact page](https://bibledavids.org/contact/) | Published contact email and Facebook, Instagram and YouTube URLs verified from the official homepage. |
| Scripture | Mark 16:15, King James Version | Verse excerpt attributed in the preview. Leadership translation approval pending. |

Leadership review also covers the campaign name, one-million target, proposed seed and funding areas, roadmap, campaign copy, privacy notice, approved sharing destination and impact reporting definitions.

## Architecture and financial dependencies

- `lib/campaign-content.ts` holds initiative, roadmap, funding, FAQ, testimony and link configuration. Optional budget fields render only when populated. Approved written testimony entries enable manual pagination and can link to an optional video. Until an official campaign URL is approved, the share actions point to the ministry homepage.
- The presentation uses the existing demo access, ledger projection, verified adapter boundary, campaign polling and checkout preview. The internal ledger campaign identifier remains compatible with its existing fixtures. Demo and live sources stay separate. The demo checkout validates amounts and demonstrates consent choices using fixed sample details. No campaign data is written.
- The [current official partnership page](https://bibledavids.org/partner/?form=generalgiving) loads the Fundraise Up widget and embeds public element `XYJWWFHT`. The adjacent read-only theme shows the same anchor and `form=generalgiving` link. Older indexed BDM pages also contain Givebutter links. These findings establish the current public widget and legacy links, with no verified provider campaign ID for 2027.
- Payment readiness depends on confirming the approved recipient and dedicated 2027 campaign in the provider dashboard, observing sandbox success/failure/pending, testing receipts and reversals, connecting authoritative reconciliation and offline receipts, and implementing authenticated role-restricted administration before opening write routes. See [implementation and launch gates](IMPLEMENTATION.md).

## Review setup

Run a loopback-only preview with `BDM_CAMPAIGN_MODE=demo BDM_PAYMENTS_ENABLED=false npm run dev -- --hostname 127.0.0.1 --port 3100`. The local simulation is for developer review.

For Vercel, use the dedicated review project. Set `BDM_CAMPAIGN_MODE=demo`, `BDM_PAYMENTS_ENABLED=false`, `BDM_DEMO_HOSTNAME` to the exact Vercel review hostname, and `BDM_DEMO_PASSWORD` to a fresh private secret. Set all four in the scope serving that hostname. Verify signed-out 401 for homepage and campaign API, wrong-host 404, and signed-in demo totals. The official live project uses `BDM_CAMPAIGN_MODE=live` and `BDM_PAYMENTS_ENABLED=false`. See [README](../README.md) for full instructions.

## Changed files

- Homepage, layout, styles and live display in `app/page.tsx`, `app/layout.tsx`, `app/globals.css` and `app/live/page.tsx`.
- Navigation, branding, giving, progress and praise report presentation in `components/navigation.tsx`, `components/ministry-brand.tsx`, `components/giving-form.tsx`, `components/progress.tsx` and `components/testimonies.tsx`.
- Editorial content, amount presets and campaign title/formatting in `lib/campaign-content.ts`, `lib/amount.ts` and `lib/campaign.ts`.
- Added `public/media/bdm-logo.png`, `public/media/feed-the-nations.webp` and `public/media/supernatural-television.webp`.
- Local preview configuration and verification in `next.config.mjs` and `tests/scaffold.test.mjs`. Review documentation in `README.md` and `docs/VERSION-2.md`.

## Local verification

- `npm ci` used the existing lockfile. `npm test` passed all 14 tests. TypeScript and the Next.js production build passed. `npm audit` reported zero vulnerabilities.
- Chrome verified 1920, 1440, 1280, 768, 430, 390 and 360 CSS pixels without horizontal overflow. Axe found no WCAG 2.1 A/AA violations at 1440 and 390 in the automated scans.
- Browser interaction checks covered menu and keyboard dismissal, six-item pagination, keeping page two pinned through a simulated contribution, returning to the latest contribution, custom amount validation, sample checkout and name and amount consent.
- Local production HTTP checks verified signed-out route and API protection, wrong-host rejection, signed-in totals and data isolation under live or invalid configuration.
- Full-page screenshots at 1440 and 390 pixels came from an authenticated loopback production build. With motion enabled, the raised total and progress counted up to the configured demo figures. The mobile hero transferred 117,604 bytes and the desktop hero transferred 358,204 bytes in the local browser check. These measurements are local.

## Red-led brand refinement

The [official production stylesheet](https://bibledavids.org/wp-content/themes/bdm-theme-two/assets/css/main.css) and the adjacent local BDM WordPress theme agree on primary red `#D91D25`, navy `#0C1833`, near-black `#11131A`, light gray `#F5F5F5` and white `#FFFFFF`. The official red button uses white, bold text and hovers at `#B9141C`. The production site pairs white surfaces with dark text and uses dark sections with light text. Georgia is used for editorial headings and Arial for navigation and supporting copy.

Both the official header and footer load the same WordPress custom logo, a full-colour horizontal lockup. No alternate BDM lockup was verified for this use. The Hotspot, Feed the Nations and Supernatural Nation emblems belong to their respective ministry initiatives. The Dallas Mass Deliverance photograph used on desktop matches the original published by BDM byte for byte. The mobile rally image was present in the working implementation when refinement began. Its independent provenance and campaign reuse permissions still need confirmation. Original images remain in place and the campaign serves WebP derivatives. [Official homepage](https://bibledavids.org/) · [Dallas image](https://bibledavids.org/wp-content/uploads/2023/11/DMD-2-Blog-Featured-Image.png)

The selected editorial hero gives red its largest field and keeps the campaign headline and documentary image on separate surfaces. The white giving form sits over the right edge of the photograph on desktop. On mobile the photograph becomes a short band between the campaign message and giving form. The full-bleed photographic concept was also rendered with the same copy, forms and typography. Its enlarged image competed with the headline and gave the campaign less visual distinction.

Three type combinations were rendered against the live hero.
- **A, selected.** Barlow Condensed 800 keeps the mission name and year on two strong lines. Playfair Display 500 in roman and italic adds the editorial contrast previously supplied by Georgia. Manrope 400–800 handles body copy and the giving interface.
- **B.** Montserrat 800 and Libre Baskerville 500 have more horizontal weight. At the same display scale they created a third headline line and wrapped the giving title.
- **C.** Oswald 700 and DM Sans fit the headline comfortably. Their shared sans-serif character gave the campaign and Scripture more similar voices.

Only the selected Latin WOFF2 files ship. They load locally with font swapping, use system fallbacks and include their open-font licenses. Red is used for giving actions, progress, timeline markers and selected gift amounts. Navy anchors the Scripture and mandate, and warm ivory supports the editorial sections. Deep crimson `#8D1822`, warm ivory `#F8F5EF` and muted gold `#D7B781` are campaign-specific values. Gold is used selectively on dark backgrounds.

The refinement changes the homepage, global styles, Open Graph image, giving-form presentation, testimony heading and their assets. The demo, live adapter boundary, access controls, checkout logic and donor pagination remain as documented above.

Refinement verification passed all 14 automated tests, TypeScript and the production build. Chrome verified 360, 390, 768, 1280, 1440 and 1920 CSS pixels, keyboard dismissal, six-record pagination, custom-amount validation, privacy choices and demonstration checkout. Automated WCAG A/AA scans at 390 and 1440 returned zero violations. White on official red measures 5.06:1. Both hero variants, all three typography directions and the final full pages were captured in Chrome. Local hero transfers were 32,628 bytes on desktop and 135,240 bytes on mobile. The production access smoke test confirmed reviewer authentication, exact demo figures and isolation under live and invalid configurations.

## Cinematic storytelling refinement

The hero uses the existing BDM event photograph and a mobile crop from the same original. The full-width photograph sits behind the campaign message and white giving form. A black alpha overlay is strongest under the copy and fades toward the main subject. No filters or coloured tints are applied to the source photograph. The main heading leads with the human and spiritual purpose. The primary action goes to participation options, while the header and hero form keep giving directly available.

DM Serif Display 400 sets the headline, editorial headings and Scripture. Manrope 400–800 handles interface text, prose and financial figures. Barlow Condensed 800 is limited to the compact campaign identifier. Only the active WOFF2 faces are requested, use font swapping and are served locally. The DM Serif Display license is included under `public/fonts`.

The active palette is official red `#D91D25`, hover red `#B9141C`, navy `#0C1833`, near-black `#11131A`, light gray `#F5F5F5` and white `#FFFFFF`, with neutral grays for text and borders. A light red tint identifies the selected gift. The audit covered CSS tokens and literal values, component styles and inline styles, button and link states, keyboard focus, form selections and checkboxes, progress and highlighted gifts, donor avatars and pagination, testimony controls, timeline markers, checkout, live display, sticky giving and footer. The only inline style in these components is the progress scale transform. The runtime UI has no legacy gold or yellow colour values. Image and logo files retain their original colours.

The homepage now moves from the 2027 vision through the mandate and existing initiatives to the proposed seed, participation, financial progress and testimony. Financial copy describes the campaign goal as funding for ministry capacity. The testimony section continues to link to BDM’s published praise reports while campaign reuse permission is pending.

Files changed in this refinement are `app/page.tsx`, `app/globals.css`, `app/layout.tsx`, `components/giving-form.tsx`, `components/testimonies.tsx` and these review notes. Added the two DM Serif Display faces and their license. Campaign configuration, financial and access-control code, and existing ministry assets remain in place.

Final Chrome verification covered 1440, 1280, 768, 430, 390 and 360 CSS pixels. Automated accessibility scans returned zero WCAG A/AA violations at 1440 and 390. Browser interactions confirmed keyboard menu dismissal, fixed-height six-record donor pagination through a simulated gift, amount validation and demo checkout privacy choices. With motion enabled, the authenticated production build counted up to the configured demonstration figures. Reduced-motion checks confirmed the hero entrance was suppressed. All 14 automated tests, standalone TypeScript and the production build passed. The production smoke test confirmed signed-out protection, no-index, wrong-host rejection, exact fictional totals and live-mode isolation.

## Final campaign experience and giving

The homepage now follows one sequence from the cinematic hero to vision, strategy, one financial section, partnership tiers, appreciation, testimonies and the closing invitation. Scripture sits with the founder introduction. The six ministry initiatives form one editorial spread. Prayer and sharing sit with the closing invitation, and five frequently asked questions sit in the accordion before the official footer. The cinematic photograph, neutral overlay, BDM red actions and DM Serif Display and Manrope remain in use.

The mission seed, animated financial figures and six-record activity feed share a single section. The existing campaign API, pagination state, simulation gate, reviewer authentication and financial controls continue to serve both the homepage and fullscreen display. Red marks financial actions and progress. Metallic colours appear as borders on the four tier identifiers only.

`lib/campaign-content.ts` holds the four proposed giving levels and the gift records. Each tier loads its minimum into the existing, editable giving form. A separate action opens an empty custom amount field. Checkout keeps the amount when returning to the form. The optional appreciation preference appears in demo checkout at the configured proposed $1,000 box threshold. It stays in the browser tab. Approved and available gifts can add an eligibility note to the giving form. Gift eligibility, availability, photo and shipping copy are configurable. No shipping address fields or real payment actions were added.

### Asset inventory and approvals

| Item | Source and status |
| --- | --- |
| Hero | Existing desktop and mobile WebPs from the same BDM event photograph, `../../images/NOG-907.jpg`. Campaign release clearance pending. |
| Founder and strategy | Existing BDM event teaching photo and [official Feed the Nations photograph](https://bibledavids.org/wp-content/uploads/2023/09/feedthenation.webp). A campaign-specific founder message awaits approval. The founder link opens his official ministry profile. |
| Testimonies and closing | Existing prayer and ministry gathering photographs. The testimony section links to the public BDM praise reports. Reuse permission for the three attributed Canva stories and campaign video footage remains pending. |
| 4D gift box | Page 12 of Eagle Cathedral confirms the original $1,000 threshold. The original standalone photo was unavailable through view access. |
| Personalised pillow | Page 11 confirms the description and supplies no minimum amount. The original standalone photo was unavailable through view access. |
| Logo, contact and social | Existing assets and verified links from the official BDM website. |

The [Eagle Cathedral source](https://www.canva.com/design/DAGW27bljBY/kpQqVgP4d8xsthjsXlKPwA/view) allowed reading the tier and appreciation pages. Element-level access to extract original photography was denied. The appreciation section renders text until standalone originals and reuse approvals are supplied. Campaign use of the four tiers, both gifts, fulfilment terms and any recipient data collection remains subject to leadership approval.

Changed in this refinement are `app/page.tsx`, `app/globals.css`, `app/checkout/page.tsx`, `components/navigation.tsx`, `components/giving-form.tsx`, `components/checkout-preview.tsx`, `components/progress.tsx`, `components/testimonies.tsx`, `lib/campaign-content.ts` and these review notes. The refinement uses existing image and font files.

Final verification passed all 14 automated tests, TypeScript and the Next.js production build. Chrome verified 1440, 1280, 768, 430, 390 and 360 CSS pixels without horizontal overflow. Automated WCAG A/AA scans at 1440 and 390 returned no violations. Browser checks covered all four tier minimums, amount editing and return, the blank custom route, invalid amount validation, the appreciation preference controls, anonymity and public amount choice, keyboard menu dismissal and six-record donor pagination while a new fictional gift arrived. Production-mode checks confirmed count-up, reviewer authentication, wrong-host rejection, no-index, live isolation and the exact fictional dataset. Desktop and mobile full-page captures were taken in authenticated production mode.

## High-end creative redesign

The hero now contains the campaign name and one sentence. Plus Jakarta Sans is the active type family for headings, copy, financial figures, navigation and giving. It uses a locally hosted variable WOFF2 at weights 400–800 and includes its open-font license. Georgia remains available for Scripture and approved quotations. The new hero puts the worshippers at the centre of the composition, with a left-side neutral scrim on desktop and a low scrim under the title on mobile. Photo colours and the official logo retain their original artwork. The white form uses a compact USD header, six rounded amount controls, one custom field and a dynamic Give action.

The strategy leads with four documentary photographs in a horizontal spread, then a two-column mobile grid. Headings link directly to the existing ministry destinations. The navy progress section gives the raised amount visual priority and retains six donor rows. Each proposed giving tier has a compact emblem card and an amount selection action. The metals are limited to those cards. The appreciation section presents the two proposed gifts as brief descriptions while original photos are unavailable. The testimony section presents one real ministry photograph and links to BDM’s published praise reports while campaign reuse permissions are pending.

| Active imagery | Source |
| --- | --- |
| Desktop and mobile worship hero | BDM event collection `../../images/NOG-162.jpg`. Responsive WebP derivatives, with a separate mobile crop. |
| Vision and evangelism | Existing BDM event photographs for the founder and congregation. |
| Humanitarian outreach and broadcasting | Existing official Feed the Nations and Supernatural Television photographs. |
| Discipleship illustration | BDM event collection `../../images/NOTG-59.jpg`, showing people reading Scripture at a gathering. Captioning makes no claim about a specific Hotspot session. |
| Testimony section and closing | Existing BDM event photographs. They depict general ministry activity. |
| 4D box and personalised pillow | No standalone original found in the repository or neighbouring BDM asset collection. Canva element access remains denied. No replacement imagery was added. |

The current brief’s screenshots were unavailable in the workspace. Visual comparison used the prior authenticated desktop and mobile captures and the current implementation’s reported issues. Remaining approval items include campaign-photo release, the giving tiers and gift fulfilment, and reuse of named testimonies or approved video.

Changed in this pass are `app/page.tsx`, `app/globals.css`, `app/layout.tsx`, `components/giving-form.tsx`, `components/progress.tsx`, `components/testimonies.tsx`, `lib/campaign-content.ts`, these review notes, the Jakarta WOFF2 and license, and three responsive ministry photo assets. Campaign API, data isolation, payment routing and access rules remain in place.

Chrome verified all six requested widths from 360px through 1440px, with no horizontal overflow. Automated accessibility scans at 1440 and 390 returned zero violations. Browser checks covered all tier amounts, an editable custom amount, demo gift preferences, keyboard navigation, and stable six-record pagination. The authenticated local production build displayed the existing fictional totals and animated the raised amount. Wrong-host rejection, signed-out protection, no-index and live isolation passed. All 14 tests, TypeScript and the production build passed. The screenshot set includes both full pages, all requested desktop and mobile section crops and side-by-side comparisons with the previous hero. Desktop and mobile hero image transfers measured 422,598 and 114,706 bytes locally.

## Hero and giving relocation

The full-width worship hero uses the existing desktop and mobile photograph, with the campaign heading, one sentence and a red giving action. The desktop copy stays low on the left and the mobile hero gives the congregation more room above the copy. A directional neutral scrim preserves the existing photographic colours.

The homepage passes one instance of the existing giving form into the campaign progress component. Progress and giving sit side by side at desktop widths, followed by the six-record contributor feed. On mobile the order is progress, giving, then contributors. The hero, navigation, closing and sticky links share the `#give` anchor. Tier and custom links still initialise the existing form. The fullscreen display continues to show campaign progress and contributors. No asset, campaign data or payment configuration changed.

## Typography, hero preparation and current funding target

Campaign display headings, initiative names, tiers, appreciation titles, the testimony heading and the closing invitation now use uppercase Plus Jakarta Sans. The text casing for form labels, navigation, contributor names and quotations is preserved. The layout keeps one giving form in campaign progress.

The current desktop and mobile worship photographs are configured in `campaignHero` in `lib/campaign-content.ts`. Update each device’s local source, intrinsic width and height, focal position and peak neutral overlay opacity, and provide accurate shared alt text. Opacity is a decimal from 0 to 1. Supply pre-optimised WebP files in `public/media`; optional width variants produce native responsive `srcset` markup. The configured desktop asset also supplies the social preview image. The desktop frame selected in the workspace has WebP renditions of the same PNG and the mobile frame has a smaller rendition for narrow screens. Protected builds serve those variants through the existing media access rules.

The central campaign goal is 25,000,000 USD cents in `lib/campaign.ts`. The FAQ, metadata, API, homepage and live display read from that configuration. The 186 fictional demo gifts sum to $68,450 and the displayed progress and remaining amount are computed from that sum and the goal. Four larger partnership amounts sit alongside the existing small contributions. Checkout stays disabled for real payments.

Eight photographic candidates were inspected in the local event collection and public BDM media. The official [homepage](https://bibledavids.org/), [extraordinary move of God report](https://bibledavids.org/this-can-only-be-the-extraordinary-move-of-god/), [Supernatural Move of the Spirit report](https://bibledavids.org/unveiling-the-supernatural-move-of-the-spirit/) and [Dallas Mass Deliverance page](https://bibledavids.org/dallas-mass-deliverance/) were checked alongside image references in the neighbouring WordPress theme and the public [WordPress media endpoint](https://bibledavids.org/wp-json/wp/v2/media?search=deliverance). Private Media Library records were outside the available access. The standalone gallery provides original sources, pixel dimensions, visual crop previews and device suitability. The candidate images were not added to the application. Reuse clearance and selection are pending.

Final checks passed all 14 automated tests, TypeScript, the production build and Chrome at 1440, 1280, 768, 430, 390 and 360 pixels. The authenticated production capture verified the updated animated totals, protected responsive images and isolated live mode. Browser checks also covered all giving links, tier amounts, privacy and appreciation preferences, six-record pagination, the official testimony link and footer destinations. Automated accessibility scans at 1440 and 390 returned zero violations. The visual audit found no remaining references to the superseded target or its demo figures in the active code, tests or documentation.
