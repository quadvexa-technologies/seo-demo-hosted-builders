# Hosted Builders: Customer Access, Plan Gates & Ownership Requirements (`DEMO-05`)

**Effective Date:** `2026-12-12`  
**Applies To:** Wix · Webflow · Squarespace external customer engagements (SERVICE-SCOPES.md (internal client delivery standard — see [central portfolio](https://github.com/quadvexa-technologies/seo-geo-aeo-portfolio)))

---

## 1. Golden Rule: Customer Retains Account & Billing Ownership

Quadvexa **never** opens hosted-builder subscriptions under a Quadvexa personal card, personal email, or agency lock-in account (`CLIENT-DELIVERY-WORKFLOW.md`). The customer purchases and owns the platform Workspace/Site subscription and domain registrar, granting Quadvexa **scoped Collaborator / Designer / Admin access** solely for the approved engagement window (`Category B`/`C`) and revoking it cleanly at handover (09-customer-handover-checklist.md (internal client delivery standard — see [central portfolio](https://github.com/quadvexa-technologies/seo-geo-aeo-portfolio))).

---

## 2. Verified Plan & Feature Gate Reference (`Observed 2026-12-12`)

### A. Wix (`DEMO-05A` Observed Gates)
| Feature Needed by Quadvexa Client | Wix Plan / Upgrade Requirement | Pre-Upgrade Hands-On Status (`2026-12-12`) |
|---|---|---|
| Per-page Title, Description, OG, Canonical, Robots Meta, Custom JSON-LD Schema, Accessibility links | **Included in Free UI** | `HANDS-ON VERIFIED` editable prior to upgrade (`wix/29..38`). |
| Connecting Client Custom Domain | **Paid Wix Premium Plan Required** | Locked (`wix/43b..46`). |
| Activating `301` Redirect Manager (`wix/43d`) | **Paid Plan + Connected Domain** | UI opens rule form, save/activate blocked until domain connected. |
| Raw `robots.txt` Editor & `/llms.txt` (`wix/45, 46`) | **Paid Plan + Connected Domain** | Card visible in SEO Hub; gated until custom domain connected. |
| AI Visibility Overview (`wix/44`) & Custom Head Scripts (Opt-in GTM/GA4 Consent) | **Paid Wix Plan Required** | Locked (`Upgrade` badge). |

- **Required Client Role for Implementation:** Collaborator **`Website Manager` / `SEO Manager`** (or **Billing excluded** Co-Owner if connecting forms/marketing integrations) + **Google Search Console (`Full User` during release -> `Restricted User`)** + **Bing Webmaster (`Read/Write`)**.

---

### B. Webflow (`DEMO-05B` Observed Gates)
| Feature Needed by Quadvexa Client | Webflow Plan Requirement | Pre-Upgrade Starter (`$0`) Status (`2026-12-12`) |
|---|---|---|
| Designing up to `2` static pages + CMS `Blog Posts`, Page Title/Desc/OG/Canonical, Hero Image `Eager` vs `Lazy`, Minify HTML/CSS/JS, `Async JS` | **Included on Starter (`$0/mo`)** | `HANDS-ON VERIFIED` (`webflow/16..24d, 30..33b, 48d`). |
| **> `2` Static Pages, Custom Domain Hosting, Custom `robots.txt`, Auto-Generate `sitemap.xml`, Global Canonical, `/llms.txt`, `301` Redirects** | **Paid Webflow Site Plan (`Basic` / `CMS`+)** | **LOCKED (`"Add a Site plan"` · `webflow/11b, 47b, 47c, 48d, 49`).** |
| **Custom `<head>` / `</body>` Code Injection (JSON-LD `@graph` + Opt-in Analytics) & Designer `Code Embed`** | **Paid Webflow Site Plan** | **LOCKED (`"Add a Site plan"` · `webflow/23, 27c, 50b`).** |
| **`Disable Webflow subdomain indexing` (`webflow.io` protection toggle!) & Site Password Protection** | **Paid Webflow Site Plan** | **LOCKED (`webflow/47b, 23`) — Critical Staging Risk:** Do **NOT** click Publish on Starter `.webflow.io` before Site Plan is active! |
| **Private Staging (`Make staging private`)** | **Webflow Enterprise Plan Only** (`webflow/48d`) | Non-Enterprise paid Site plans rely on `Disable Webflow subdomain indexing` + optional site password protection instead. |
| **HTML/CSS/JS Static Code Export (`</>`)** | **Paid Workspace Plan (`Core`+)** | **LOCKED (`webflow/44b`)** (CMS items do not export statically). |

- **Required Client Role for Implementation:** Workspace **`Guest` / `Site Designer` / `Admin`** access inside the client's paid Workspace + Site Plan, **OR** paid Freelancer/Agency Seat invited by the customer without touching customer billing details.

---

### C. Squarespace (`DEMO-05C` Observed Gates)
| Feature Needed by Quadvexa Client | Squarespace Plan Requirement | 14-Day Trial Status (`2026-12-12`) |
|---|---|---|
| Editing Fluid Engine Pages, Global/Page SEO Titles & Descriptions, `Hide Page from Search`, Image Alt/Filename, **`URL Mappings` (`301`/`302`)**, **`LLMS.txt`**, Binary Crawler Toggles | **Included during 14-Day Free Trial** | `HANDS-ON VERIFIED` (`squarespace/10, 14b, 19b, 21b, 26b, 35c`). |
| **Publishing Publicly (`Site Availability: Public`)** | **Paid Squarespace Website Plan** (`UPGRADE TO PUBLISH`) | Trial locked `Private` (`squarespace/08, 16c`). |
| **Custom Code Injection (`<head>`, Per-Page Code Injection, JSON-LD `@graph`, Custom Consent Scripts)** | **Paid Squarespace Core / Business+ Plan** (`Upgrade` gate) | **LOCKED (`squarespace/25c, 28`).** |
| **Raw `robots.txt` File Editing (`OAI-SearchBot` vs `GPTBot` Split)** | **`PLATFORM CONTROLLED` (Unavailable on Standard Plans)** | Zero raw `robots.txt` editor exists (`Crawlers` offers binary toggles only · `squarespace/10`). |
| **Enterprise `SSO Protected` Staging** | **Squarespace Enterprise Only** (`squarespace/08`) | Non-Enterprise published staging uses Site Password (`Site Availability: Password Protected`). |

- **Required Client Role for Implementation:** **`Administrator`** or **`Website Editor + Store/SEO`** Contributor permissions invited directly to client email + **Search Console / GA4 / Bing** least-privilege grants.

---

## 3. Engagement Go/No-Go Pre-Flight Check Before Quoting Category B Implementation

Before approving any paid implementation scope (`Category B`) on Wix, Webflow, or Squarespace:
1. Confirm **active billing plan tier** in writing — specifically verify whether custom `<head>` Code Injection, JSON-LD, `301` redirects, custom domain, and `robots.txt` / indexing toggles are unlocked in the client's actual dashboard.
2. Confirm **whether platform privacy/analytics defaults meet client legal counsel requirements** (especially when native Squarespace/Wix forms omit opt-in consent checkboxes or inject vendor analytics before consent on lower plans).
3. Disclose **all unchangeable `PLATFORM CONTROLLED` limits** (e.g., Squarespace's lack of raw `robots.txt` AI-bot split; Webflow Starter's `.webflow.io` `noindex` paywall; Wix Harmony's proprietary DOM/image-loading attributes) in `04-issue-and-recommendation-register.md` **before** implementation starts.
