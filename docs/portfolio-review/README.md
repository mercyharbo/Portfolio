# Portfolio review · 29 December 2026

The strongest interview material is the distinction between a delayed payment and a failed purchase in SwiftLink, followed by OpenRoleHQ’s candidate workflows and HRIS’s role-specific approvals. The key remaining weakness is evidence of usage after delivery.

## Audit and implementation

No critical build failure surfaced. High priorities were mobile identity, project order and access to the current CV. Medium priorities were repetitive descriptions, employment navigation, image metadata and contact feedback. Additional screenshots and custom analytics remain follow-up work.

| Previous | Updated | Reason | Expected benefit |
| --- | --- | --- | --- |
| Generic introduction, mobile identity hidden | Name, role, stack, experience and availability at all sizes | Recruiters need quick context | Faster role screening |
| Restaurant and event projects first | SwiftLink, OpenRoleHQ and HRIS first | Show ownership and complex state handling early | More specific interview questions |
| Five case studies | Six with 0210 Gold and a labelled development preview | Show commerce across online and WhatsApp sales | Give clients a concrete retail example |
| General freelance entry | Added dated Leban Street work and linked matching experience to studies | Clarify engagement scope | Easier verification |
| Older PDF and general contact form | Verified frontend CV, separate view and download actions and optional enquiry type | Differentiate hiring and project conversations | Clearer first contact |
| Entire project catalogue imported in client header | Server selects two menu summaries | Keep case study data out of menu JavaScript | Less client data to load |

## Homepage captures

| Width | Before | After |
| --- | --- | --- |
| 390 px | [Before](before-390.webp) | [After](after-390.webp) |
| 1440 px | [Before](before-1440.webp) | [After](after-1440.webp) |

The baseline uses the existing local production build. Captures use browser fallback fonts. The deployed site could not be compared directly.

## Verification

- Production build, TypeScript, ESLint, four contact-request tests and Git whitespace checks passed. Node emitted a module-format warning for the TypeScript tests.
- Chromium loaded the generated production HTML, scripts, CSS and source images through request interception because the sandbox could not connect to the running development server. External scripts and fonts were excluded. This does not cover network delivery, Next image optimisation, production redirects or real email delivery.
- All ten pages passed checks at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 pixels. Checked layout width, headings, image decoding and alt attributes, local destinations, same-page anchors, canonical URLs and JSON-LD parsing. No unexpected console errors in the final run. The contact retry test deliberately returned one HTTP 500.
- Checked reduced motion, normal-motion anchor scrolling, Escape and menu focus restoration, required-field errors, enquiry selection, failed submission, retained input and successful retry. No message was sent. PDF bytes matched the local frontend CV. Native phone PDF viewers and screen readers remain untested.
- The sitemap contains ten URLs. WebSite is shared, ProfilePage is scoped to home and ContactPage describes contact. Removed inaccurate fixed PNG metadata for project WebP files. No external rich-result validation or WCAG certification.
- Featured cover files total 396,770 bytes versus 1,440,104 previously, before Next image resizing. This measures source assets only. No Lighthouse or field performance claim. No gallery history asset path appeared in the built client scripts.

## Change map

- src/components/Hero.tsx, About.tsx, CTA.tsx, FAQ.tsx and src/app/about/page.tsx handle positioning and availability.
- src/data/experience.json and src/components/Experience.tsx hold the timeline and related work. Header, Footer, editorial and contact links use confirmed destinations. public/Afolabi-Frontend.pdf is the current CV. The legacy PDF remains for old links.
- src/data/projects.json, src/lib/projects.ts and src/data/project-stories.ts supply project order, media and engineering narratives. The project section, detail actions, work collection and detail template share these values.
- src/app/work/0210-gold/page.tsx and public/images/projects/0210-stock.webp add the retail case study using two frames from the inventory demonstration. No customer contact details, transaction receipts or acquisition numbers are shown.
- src/app/contact/page.tsx and src/components/contact-form.tsx handle enquiries. The optional topic is included in the existing message body. No API or provider changes.
- src/lib/seo.ts, src/app/layout.tsx, src/app/page.tsx and src/app/globals.css cover metadata, navigation payload, motion and contrast.

## Release priorities

1. Before release, verify the www canonical host and SwiftLink from an unrestricted network. Resolve the certificate mismatch on learn.adaptibles.com before linking it. Keep the role in Experience while public material is unavailable.
2. Add approved retail storefront imagery and production URL when available. Collect one dated example of adoption for each lead project. See [evidence checklist](../portfolio-evidence-needed.md).
3. Verify the existing Gettinlytics event API and consent behaviour before wiring custom events. The production tracker is unchanged. Check on-device performance and keyboard and screen reader use on a preview before release.
