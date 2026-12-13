# Case Study: Auditing SaaS Limitations, Plan Gates & Built-In Blind Spots Across Wix, Webflow, and Squarespace (`DEMO-05`)

> **Disclosure:** Built strictly inside zero-cost free/trial sandboxes (`2026-12-12`) for fictional studio **Cedar & Stone Interiors**, paired with strictly read-only inspections of official public vendor showcases (`Platform Observation — External Official Showcase`). External template metrics are vendor observations, not Quadvexa client outcomes.

---

## 1. Executive Summary
- **Platforms Evaluated:** Wix Harmony Free (`DEMO-05A`) · Webflow Starter `$0` (`DEMO-05B`) · Squarespace 14-Day Trial (`DEMO-05C`)
- **Objective:** Establish honest, reproducible platform boundaries, paid-plan prerequisites, native audit blind spots, and client-safe delivery SOPs before advising any hosted-builder buyer on SEO/GEO/AEO retainers.
- **Key Achievement:** Documented platform capabilities side-by-side (`16+` technical dimensions), caught high-risk platform traps missed by native dashboards (`Webflow` Starter `.webflow.io` indexing exposure, `Squarespace` `6/10` `404` sitemap URLs & lack of raw `robots.txt`, `Wix` `1.65 MB` raw HTML payloads), authored repeatable SOPs for each platform, and proved exact external verification (`RankX` + `Playwright` + `axe-core` + `Lighthouse`).

---

## 2. Fictional Client / Project Background
Small service firms commonly assume choosing Wix, Webflow, or Squarespace solves technical SEO automatically once dashboard checklists turn green. In reality, each hosted builder restricts critical crawl, schema, redirect, consent, or DOM behaviors either permanently or behind subscription upgrades. Using a unified fictional residential architecture brief (**Cedar & Stone Interiors**), Quadvexa tested every native editor panel directly and verified live vendor-rendered output externally.

---

## 3. Initial Technical, SEO, GEO, AEO, Performance & Accessibility Baseline
Testing untouched free/trial templates and public vendor showcases surfaced recurring structural defects:
- **Webflow (`coolvia.webflow.io` / *Homura*):** `hero.avif` (`1920x1280`) defaulted to `Lazy: loads on scroll`; template CTA remained hardcoded externally to `https://homura.webflow.io/`; showcase emitted `0` JSON-LD, `231` dimensionless images, `2` `axe-core` issues, and Mobile Perf `33`.
- **Squarespace (`altaloma-fluid-demo.squarespace.com` / Trial):** Fluid Engine placed mobile hero photography above `H1`; Contact forms omitted optional privacy consent controls; showcase rendered **`2` `<h1>` elements**, `3` `axe-core` violations (`label` critical), Mobile Perf `36`, and **`6/10` sampled sitemap URLs returning HTTP `404`**.
- **Wix (`wh-1169` / `My Site 1`):** Free template retained sample placeholders, lacked connected-domain redirects/`robots.txt`, omitted contact form consent checkboxes, and official inner preview delivered `1.65 MB` uncompressed HTML with `10.4s` Mobile LCP (`Perf 38`).

---

## 4. Key Fixes & Engineering Changes Implemented
1. **Native Editor Remediations Verified Live in Free/Trial UIs (`2026-12-12`):**
   - **Wix:** Updated metadata (`Title`, `Description`, `og:*`), set `H1` hierarchy, applied free custom **`Organization` JSON-LD** (`3/11 -> 4/11`), and tested granular robots meta + AI Alt-Text fixes (`24` vector/mask edge cases logged).
   - **Webflow:** Switched `hero.avif` loading from `Lazy` to `Eager` (`width`/`height`/alt checked), fixed `H1` tag hierarchy, added `Blog Posts` CMS structure, enabled minification/Async JS, and isolated `.webflow.io` indexing hazard + external hardcoded CTA missed by native `Audits (U)`.
   - **Squarespace:** Updated Global & sub-page SEO appearance (`0/4 -> 2/4`), fixed `IMAGE ALT TEXT` & filename hygiene, authored & saved `301 URL Mappings` (`/legacy-consulting -> /services`) plus `/llms.txt` directly in unlocked Trial panels, and audited Fluid Engine mobile stacking.
2. **Delivery Governance Artifacts Authored:** Created unified Copy/JSON-LD handoff pack (`shared-content/`), Plan Prerequisite Gate (`PLATFORM-ACCESS-AND-PLAN-REQUIREMENTS.md`), and step-by-step Platform SOPs (`PLATFORM-SPECIFIC-SEO-SOPS.md`).

---

## 5. Structured Data, Crawling & Indexing Architecture
Hosted SaaS builders split control awkwardly across plan tiers:
- **Wix** allows free per-page JSON-LD (`32-jsonld-applied.png`) but requires a custom domain to activate live `301` redirects, raw `robots.txt`, and `/llms.txt`.
- **Webflow** locks global canonicals, `robots.txt`, custom `<head>` JSON-LD, `Code Embed`, `301` redirects, **and even `.webflow.io` subdomain `Disallow: /`** behind paid Site Plans (`webflow/47b`).
- **Squarespace** unlocks `URL Mappings` (`301`) and `/llms.txt` on trial, locks `<head>` Code Injection/JSON-LD until paid tiers, and **never provides a raw `robots.txt` editor**—allowing only binary toggles (`Search crawlers` vs `AI crawlers` combined).

---

## 6. Before-and-After Comparison Table (Platform Capabilities Verified)

| Platform Dimension | Native Plan / Sandbox Observed (`₹0`) | Quadvexa Delivery Boundary & Mitigation |
|---|---|---|
| Schema.org `@graph` JSON-LD | Free on **Wix**; Paid plan required on **Webflow** & **Squarespace** | Prepared unified `@graph` JSON-LD pack (`shared-content/`) + paid-tier prerequisite gate |
| `robots.txt` & AI Bot Split | Paid domain/plan on **Wix**/**Webflow**; Binary-only on **Squarespace** | Explicit `GEO` capability disclosure on Squarespace retainers |
| Hero Image `LCP` / Lazy Bug | Webflow native `Audits` passed lazy Hero (`No issues found`) | Mandatory manual Designer/DOM verification (`Lazy -> Eager`) |
| Sitemap Integrity | Webflow `.webflow.io` Starter indexing hazard; Squarespace `6/10` showcase `404`s | External `RankX` `check-sitemap` + `crawl-site` before launch sign-off |

---

## 7. Visual Evidence & Screenshots

| Native Editor & GEO UI Evidence | Platform Showcase Observations (`Read-Only`) |
|---|---|
| ![Wix Org JSON-LD Applied](evidence/screenshots/wix-editor-jsonld-applied.png) | ![Webflow Showcase](evidence/screenshots/webflow-showcase-desktop.png) |
| ![Webflow Hero Eager Fix](evidence/screenshots/webflow-editor-hero-eager.png) | ![Squarespace Showcase](evidence/screenshots/squarespace-showcase-desktop.png) |
| ![Squarespace LLMs.txt Saved](evidence/screenshots/squarespace-editor-llms-txt.png) | ![Wix Showcase](evidence/screenshots/wix-showcase-desktop.png) |

---

## 8. How to Reproduce / Inspect Locally
- Review [`docs/PLATFORM-SPECIFIC-SEO-SOPS.md`](./docs/PLATFORM-SPECIFIC-SEO-SOPS.md) and [`docs/PLATFORM-ACCESS-AND-PLAN-REQUIREMENTS.md`](./docs/PLATFORM-ACCESS-AND-PLAN-REQUIREMENTS.md) before quoting hosted-builder work.
- Run `python scripts/verify_clean_repo.py` and `node --check scripts/audit-public-showcases.mjs` to validate JSON summaries, link integrity, and script syntax; follow [`docs/REPRODUCTION-AND-RESTORATION-GUIDE.md`](./docs/REPRODUCTION-AND-RESTORATION-GUIDE.md) for sandbox inspection steps.

---

## 9. Known Limitations & Unproven External Outcomes
All four clarifying limitations recorded at acceptance remain binding:
1. Observed paywalls/locks reflect `2026-12-12` platform state, not guaranteed permanent vendor rules.
2. Omitted default form checkboxes in sandbox templates do not establish legal noncompliance.
3. Read-only external template observations (`coolvia.webflow.io`, `altaloma-fluid-demo.squarespace.com`, `wix.com/.../wh-1169`) do not measure Quadvexa client optimization outcomes.
4. Unpublished sandbox saves (`Not published` / `Private`) do not establish live CDN HTML output without paid publishing verification.

---

## 10. Related Demonstrations & Contact
- Central Portfolio Overview (`DEMO-00`–`DEMO-06`): [`@quadvexa-technologies/seo-geo-aeo-portfolio`](https://github.com/quadvexa-technologies/seo-geo-aeo-portfolio)
- Shopify Reference Store Demo (`DEMO-03`): [`@quadvexa-technologies/seo-demo-shopify`](https://github.com/quadvexa-technologies/seo-demo-shopify)
- **Discuss Your Hosted Website SEO Plan:** [`https://quadvexa.com/contact`](https://quadvexa.com/contact)
