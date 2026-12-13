# Reproduction & Sandbox State Guide — DEMO-05 Hosted Builders

**Scope:** `DEMO-05A` (Wix Harmony Free) · `DEMO-05B` (Webflow Starter `$0`) · `DEMO-05C` (Squarespace 14-Day Trial)  
**Spend Policy:** `₹0` (Zero paid plans, custom domains, or cards entered)  
**Evidence Root:** [`./evidence/`](../evidence/)

---

## 1. Architectural Note: Sandbox vs. Local Reproducibility
Unlike code-backed demonstrations (`DEMO-01` WordPress ZIP, `DEMO-02` WooCommerce SQLite ZIP, `DEMO-03` Shopify Dawn Liquid repo, `DEMO-04` Next.js cold source archive), hosted SaaS builders **do not permit exporting executable site backups (`Wix`, `Squarespace`) or CMS/Site Settings on free Starter plans (`Webflow`)**. Reproducibility on `DEMO-05` therefore consists of:
1. Preserving the exact **content/SEO pack** (`shared-content/CONTENT-AND-SEO-PACK.md`, `STRUCTURED-DATA-DRAFT.json`) applied inside each SaaS sandbox.
2. Preserving curated editor and showcase screenshots in [`../evidence/screenshots/`](../evidence/screenshots/).
3. Preserving the repeatable **read-only showcase observation harness** (`scripts/audit-public-showcases.mjs`) covering external vendor templates under Section 17 (`Platform Observation — External Official Showcase`).

---

## 2. Preserved Demo Accounts & Non-Indexed Sandbox States (`2026-12-12`)

| Track | Workspace / Draft Identity | Plan & Expiry | Indexing / Publish Guard Preserved |
|---|---|---|---|
| **`DEMO-05A` Wix** | `My Site 1` (`e7df54ee-d66a-4d3f-969c-8ce770213fb6`, cloned from `Leadsuit Consulting`) | Free (`₹0`) | **`Not published`** + global `"Let search engines index your site = OFF"` (`wix/41b`) |
| **`DEMO-05B` Webflow** | `Cedar and Stone Interiors Demo` (`cedar-and-stone-interiors-demo.design.webflow.com`, cloned from `Homura`) | Starter (`$0/mo`) | **`This site is not published.`** + `Home` `Sitemap indexing: Off` (`webflow/24d`). Do **not** click Publish on Starter because `Disable Webflow subdomain indexing` is paywall-locked! |
| **`DEMO-05C` Squarespace** | `Altaloma` (`bison-sawfish-b8hr.squarespace.com/config/`) | 14-Day Card-Free Trial (`Expires Dec 26, 2026`) | **`Site Availability: Private`** (`Public` upgrade-locked `squarespace/08, 16c`) + `URL Mappings` `301` staged (`/legacy-consulting -> /services`) |

*(Security boundary: Zero cookies, browser session tokens, Google/Wix/Webflow/Squarespace passwords, or DPAPI blobs are archived inside this directory or final review ZIP.)*

---

## 3. Re-Running the Read-Only Showcase Observation Audit (`Section 17`)
To re-verify external vendor showcase template behavior without mutating any client or demo site:
```powershell
# From the repository root:
node scripts/audit-public-showcases.mjs
```
Prerequisites already present on this machine:
- Node.js `v24.16.0`
- Global Playwright (`1.64.1` w/ Playwright headless `chromium-1243`), Lighthouse `12.6.1`, `@axe-core` `4.10.3` (bundled with LHCI), and frozen `seo-resources/skills/seo-geo/scripts/` (`audit-page.mjs`, `check-crawlers.mjs`, `check-sitemap.mjs`).

After running, confirm zero Chromium/Node server processes or local demo listeners remain:
```powershell
Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -in 3000,3104,3105,9411 }
```

---

## 4. Cleanup / Restoration Rules for Client Hosted-Builder Projects
Before modifying any **real paying client's** Wix, Webflow, or Squarespace workspace:
1. **Wix:** Site History (`Dashboard > Site Actions > Site History`) + export manual screenshot log of `Page SEO Settings`, `Redirects`, and `Custom Code` before editing.
2. **Webflow:** Capture a named manual restore backup point inside Designer (`Ctrl+Shift+S` / `Cmd+Shift+S` -> Site Settings `Backups`) before editing CMS bindings, global `<head>`, or `robots.txt`.
3. **Squarespace:** Duplicate any non-live layout page prior to major Fluid Engine mobile/desktop rearrangement, export CSV copies of existing `URL Mappings` (`14b`) and custom CSS/`Code Injection`, and remember Squarespace `Export` only emits partial WordPress XML (`12`), never a full site restore archive.
