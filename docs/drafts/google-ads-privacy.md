# DRAFT — Google Ads measurement: proposed legal wording (NOT PUBLISHED)

Status: **proposed, not live.** The live Privacy Policy (`app/legal/privacy/content.js`), the subprocessor list
(`app/legal/subprocessors-data.js`), the DPA and the PDFs in `public/legal/` are unchanged by Phase 1, because
existing tests pin their current text and because the wording needs Eddie's (and the attorney's) approval.

**Release rule:** the Google Ads banner and tag (Phase 1 code) must not reach production until this wording is
approved and published, because the live policy says "We do not use third-party advertising or cross-site
tracking cookies." The code and the policy ship together.

What the code does (so the wording can be checked against it):
- Nothing from Google loads, and no request goes to Google, until the visitor presses Accept (Google Consent Mode v2, basic).
- On Accept: Google's `gtag.js` loads with tag AW-18635763502 and sets Google cookies (for example `_gcl_au`, `_gcl_aw`).
- Decline, or Cookie Preferences withdrawal: Google cookies are removed and the page reloads without the script.
- The choice is kept in a first-party cookie `zerbiq_consent` on `.zerbiq.com` for 12 months.
- A browser Global Privacy Control signal is treated as Decline; the tag never loads.
- No name, email, phone number or account data is sent to Google. Google receives what its tag collects by itself
  (page address, referrer, the ad click identifier, cookie identifiers, IP address and browser details).

---

## Section 6 — proposed replacement (current text → new text)

Current: "We do not sell personal information, and we have not sold personal information in the preceding 12 months. We do not “share” personal information for cross-context behavioral advertising, process personal information for targeted advertising, or use personal information for profiling in furtherance of decisions that produce legal or similarly significant effects. We have no actual knowledge of selling or sharing the personal information of consumers under 16 years of age."

Proposed:

> We do not sell personal information, and we have not sold personal information in the preceding 12 months. We do not use personal information for profiling in furtherance of decisions that produce legal or similarly significant effects. We have no actual knowledge of selling or sharing the personal information of consumers under 16 years of age.
>
> **Advertising measurement on zerbiq.com.** If you accept advertising cookies on zerbiq.com, Google LLC receives limited information about your visit, such as the page you viewed, the ad click that brought you to our website, a cookie identifier, your IP address and your browser type, so that we can measure the results of our Google advertising. We do not send Google your name, email address, phone number or any account or Customer Data from the Service, and we do not use information from your use of the Service to target advertising. Some state laws may treat this kind of advertising measurement as “sharing” personal information for cross-context behavioral advertising. It happens only if you accept; you can decline, or change your choice at any time, with the “Cookie Preferences” link at the bottom of every page of zerbiq.com. We treat a Global Privacy Control signal from your browser as a decline.

Open points for the attorney: (1) whether Google Ads conversion measurement is "sharing" or "targeted advertising" under CCPA/CPRA and the other state laws, and whether the California "Do Not Sell or Share My Personal Information" link is needed in addition to Cookie Preferences; (2) whether visitors from the EU/UK need a fuller consent notice; (3) whether Phase 2 (registration and paid-subscription conversions) changes the answer.

## Section 7 — proposed replacement

Current sentence: "We do not use third-party advertising or cross-site tracking cookies."

Proposed replacement for that sentence (the rest of Section 7, including the Crisp sentence and the Global Privacy Control paragraph, stays):

> On zerbiq.com we use advertising measurement cookies from Google LLC only if you accept them in our cookie banner. They are set by Google’s advertising tag (for example cookies named _gcl_au or _gcl_aw) and help us see which Google ads led a visitor to our website. Before you choose, and if you decline, Google’s advertising tag is not loaded and no advertising cookies are set. We remember your choice in a first-party cookie named zerbiq_consent for 12 months. You can change or withdraw your choice at any time with “Cookie Preferences” in the footer of zerbiq.com; withdrawing removes the Google advertising cookies from your browser. The Service itself (app.zerbiq.com) does not use third-party advertising cookies.

(That last sentence is true for Phase 1 only. It must be revisited in Phase 2 when registration tracking is added to the app.)

Also proposed: change the opening of Section 7 from "...may use limited first-party analytics" only if the attorney wants analytics named; Phase 1 loads no analytics product.

## Subprocessor list — proposed new entry (`app/legal/subprocessors-data.js`)

```js
{
  name: 'Google LLC (Google Ads measurement)',
  purpose: 'Measures which Google ads lead visitors to zerbiq.com. Only if the visitor accepts advertising cookies on the website.',
  data: 'Visitor’s page views on zerbiq.com, the ad click identifier, cookie identifiers, IP address and browser details. No Customer Data and no account details.',
},
```

Open point: `SUBPROCESSORS` is shared with DPA Section 6, which is about Client Customer Data. This entry concerns zerbiq.com website visitors, not Customer Data. Choose: (a) list it in the shared list as above (simplest, and the Crisp entry already sets this precedent: "Live chat ... on the zerbiq.com website"), or (b) a separate "Website visitors" heading. Draft assumes (a).

Also needed on approval: bump "Last Updated" on the Privacy Policy, change the comment date at the top of `subprocessors-data.js`, rebuild the Privacy Policy PDF, and update the tests that pin the old sentences (`tests/legal-quickbooks.test.mjs` Section 7, subprocessor tests).

## Crisp live chat — separate concerns, not changed in Phase 1

Crisp loads on every page for every visitor today, with no consent gate (`app/layout.js`). It sets its own cookies and
records visit information such as pages viewed. Questions for later review:
1. Should Crisp load only after the same Accept (or be limited to "essential" under a chat-on-request design)?
2. If the banner says cookies are "off", a visitor can still receive Crisp cookies; the Phase 1 banner wording is therefore limited to *advertising* cookies on purpose.
3. EU/UK visitors: Crisp's identifiers would normally need consent under ePrivacy.
