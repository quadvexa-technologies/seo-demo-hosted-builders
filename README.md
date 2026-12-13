# Hosted Builders SEO, GEO & AEO Capability Matrix (`Wix`, `Webflow`, `Squarespace` — `DEMO-05`)

> **Portfolio Disclosure & Attribution Scope:** Built strictly under `₹0` free/trial sandboxes (`2026-12-12`) for fictional studio **Cedar & Stone Interiors** (`Not published` / `Private`) paired with strictly read-only external vendor showcase inspections (`coolvia.webflow.io`, `altaloma-fluid-demo.squarespace.com`, `wix.com/website-template/view/html/wh-1169`). External showcase figures are **`Platform Observation — External Official Showcase`**, never Quadvexa implementation results.

- **Case Study (Customer-Readable Walkthrough):** [`CASE-STUDY.md`](./CASE-STUDY.md)
- **Live Services Reference:** [`https://quadvexa.com/contact`](https://quadvexa.com/contact)

---

## 1. Platform Comparison Snapshot (`2026-12-12` Verified Observations)

| Capability | `Wix` (`Harmony Free`) | `Webflow` (`Starter $0`) | `Squarespace` (`14-Day Trial`) |
|---|---|---|---|
| Public Staging Lock Without Paywall | Safe (`Not published`, Indexing `OFF`) | **HAZARD:** `.webflow.io` `Disallow: /` locked behind Site Plan (`Published = indexable`) | Safe (`Site Availability: Private`) |
| Per-Page Title / Desc / Canonical | Native (`+` granular `nosnippet` robots) | Native (auto trailing-slash strip; Global canonical locked) | Native global + per-page (`100`/`400` char caps) |
| Custom `@graph` JSON-LD Injection | **Free per page** (`3/11 -> 4/11` applied) | Locked (`<head>` Custom Code & `Code Embed` paywalled) | Locked (`Code Injection` upgrade-gated) |
| Native `301` Redirects | Requires custom domain plan | Paid Site Plan required | **Unlocked on Trial** (`URL Mappings` tested) |
| Raw `robots.txt` vs `/llms.txt` | Both require custom domain plan | Paid Site Plan required | **Permanent limit:** `Crawlers` binary switches only (no raw `robots.txt`); **`/llms.txt` unlocked** |
| Built-In Native AuditBlind Spots | Vector items skipped by AI Alt Wizard | Native `Audits` missed lazy hero `avif` & external `homura.webflow.io` CTA | Fluid Engine separate mobile coordinates (`image above H1`) |

---

## 2. Read-Only Vendor Showcase Findings (`Platform Observation — External Official Showcase`)

- **Webflow (`https://coolvia.webflow.io/`):** Full `1,538`-word SSR HTML, `Disallow: /`, `0` JSON-LD, `231` un-dimensioned images with lazy hero loading, `2` `axe-core` fails, Mobile Perf `33` (`9,308 ms` LCP) vs Desktop `72`.
- **Squarespace (`https://altaloma-fluid-demo.squarespace.com/`):** `253` words SSR, `2` `<h1>` headings, unified AI bot block in `robots.txt`, **`6 / 10` sampled sitemap URLs HTTP `404`**, `3` `axe-core` fails (`critical` label missing), Mobile Perf `36` (`CLS 0`) vs Desktop `69`.
- **Wix (`wix.com/website-template/view/html/wh-1169` -> `/demone2/design-blog`):** Outer wrapper `174 px` mobile overflow; inner document `1.65 MB` uncompressed HTML (`>50%` of Googlebot's `2 MB` parse window), `noindex`, `0` JSON-LD, Mobile Perf `38` vs Desktop `57`.

---

## 3. Repository Contents

- `docs/` — [`HOSTED-BUILDER-CAPABILITY-MATRIX.md`](./docs/HOSTED-BUILDER-CAPABILITY-MATRIX.md), [`PLATFORM-ACCESS-AND-PLAN-REQUIREMENTS.md`](./docs/PLATFORM-ACCESS-AND-PLAN-REQUIREMENTS.md), [`PLATFORM-SPECIFIC-SEO-SOPS.md`](./docs/PLATFORM-SPECIFIC-SEO-SOPS.md), [`REPRODUCTION-AND-RESTORATION-GUIDE.md`](./docs/REPRODUCTION-AND-RESTORATION-GUIDE.md)
- `shared-content/` — Unified SEO/AEO copy pack & target Schema.org `@graph` JSON-LD draft prepared for paid-tier deployment
- `scripts/` — Read-only external showcase audit harness (`audit-public-showcases.mjs`) & hygiene validator (`verify_clean_repo.py`)
- `evidence/` — Compact showcase metrics JSON, `KNOWN-LIMITATIONS.md`, provenance/redaction notes, & `9` curated clean screenshots

---

## 4. Verification & Limitations

- Run `python scripts/verify_clean_repo.py` and `node --check scripts/audit-public-showcases.mjs` cleanly anywhere with Python 3 / Node.
- Why full app source is absent: Wix, Webflow Starter, and Squarespace are proprietary closed SaaS platforms without open full-site source exports. All documented restrictions and caveats remain explicit in [`evidence/KNOWN-LIMITATIONS.md`](./evidence/KNOWN-LIMITATIONS.md).
- Licensed under [`LICENSE`](./LICENSE) with strict vendor attribution in [`THIRD-PARTY-NOTICES.md`](./THIRD-PARTY-NOTICES.md).
