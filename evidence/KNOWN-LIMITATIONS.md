# Known Limitations & Scope Boundaries — DEMO-05 Hosted Builders (`Wix`, `Webflow`, `Squarespace`)

**Workstream:** `DEMO-05A` (Wix Harmony Free) · `DEMO-05B` (Webflow Starter `$0`) · `DEMO-05C` (Squarespace 14-Day Trial)  
**Spend:** `₹0` (Zero paid upgrades, custom domains, credit cards, or external third-party apps)  
**Verification Date:** `2026-12-12` *(Accepted by ChatGPT Review `75ffbfc55ab0f162549c6717966498ae507050144a9c855fa2e72b980fbd1393` within restricted sandbox/trial scope — `0` upgrades purchased)*

> **Four Mandatory Clarification Boundaries (`Accepted Review Conditions`):**
> 1. **Dated Platform Observations:** All documented paywalls, UI options, and feature locks reflect dated observations on **`2026-12-12`**, not guaranteed permanent platform restrictions (vendors update pricing tiers and editors over time).
> 2. **Privacy Checkbox Nuance:** Observing that default Wix/Squarespace templates omit a built-in opt-in consent checkbox **does not automatically establish legal noncompliance**; legal obligations depend on jurisdiction, lawful basis, disclosure notices, and formal legal counsel review.
> 3. **Showcase Attribution:** External official showcase observations (`Section 17`: `coolvia.webflow.io`, `altaloma-fluid-demo.squarespace.com`, `wh-1169`) reflect third-party vendor templates only and **are not Quadvexa optimization outcomes**.
> 4. **Unpublished Sandbox Boundary:** Unpublished/private native editor configurations do **not establish live production HTTP/HTML/indexing output** until published on a client-owned domain and externally verified.

---

## 1. Free / Trial Paywall & Publication Boundaries (`DEMO-05A/B/C`)
Because Quadvexa strictly enforced its `₹0` budget cap and zero-index laboratory safety policy across all three workspaces, several production features could only be verified up to their **dashboard paywall gate** rather than post-publish HTTP responses:
1. **No Live Custom-Domain Production URLs:** None of the three `Cedar & Stone Interiors` sandboxes was connected to a paid custom domain or published publicly (`Wix: Not published + indexing OFF`; `Webflow: Not published + Sitemap indexing Off`; `Squarespace: Site Availability = Private, trial expires Dec 26, 2026`).
2. **Paywall-Gated Features Verified as Locked on Free/Trial Plans:**
   - **Wix Free (`DEMO-05A`):** `301 URL Redirect Manager` activation (`43d`), custom `robots.txt` editor (`45`), `/llms.txt` editor (`46`), custom `<head>` tracking/consent embeds, and `AI Visibility Overview` (`44`) require a connected domain/paid plan.
   - **Webflow Starter `$0` (`DEMO-05B`):** Static page count is capped at `2` (`11b`); per-page `<head>` / `</body>` custom code (`23`), site-wide Custom Code (`50b`), Designer `Code Embed` (`27c`), custom `robots.txt` (`47b`), `Disable Webflow subdomain indexing` (`47b`), auto-generated/custom sitemaps (`47c`), Global canonical (`47c`), `/llms.txt` (`47c`), `301` redirects (`49`), custom domains (`48d`), and `</> Export code` (`44b`) ALL require a paid Site/Workspace plan (`Make staging private` requires Enterprise `48d`).
   - **Squarespace 14-Day Trial (`DEMO-05C`):** Public publishing (`08`, `16c`), per-page `Code Injection` (`25c`), site-wide `Code Injection` (`28`), and `AI Visibility` metrics (`20`, `40`) are upgrade-locked.

## 2. Hard Platform Architectural Ceilings (Even on Standard Paid Plans)
1. **Squarespace Has No Raw `robots.txt` Editor (`PLATFORM CONTROLLED`):** `Settings > Website > Crawlers` (`squarespace/10`) exposes only two binary switches (`Block Search Engine Crawlers` and `Block Known Artificial Intelligence Crawlers`). Verified on official showcase `altaloma-fluid-demo.squarespace.com/robots.txt`, Squarespace merges AI crawlers (including `GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`, AND `DuckAssistBot`) into one combined block group — leaving **no native way to block AI model training while leaving AI search retrieval open** via `robots.txt`.
2. **Squarespace Partial Export Only (`PLATFORM CONTROLLED`):** `Settings > Website > Import & Export Content` (`12`) supports only partial WordPress XML content export, not full design/CSS/store portability.
3. **Webflow Starter `.webflow.io` Indexing Hazard:** `Disable Webflow subdomain indexing` is locked `On` (indexable) unless a paid Site Plan is added (`webflow/47b`). Publishing an unfinished Starter workspace to `.webflow.io` risks public search indexing before technical QA finishes.
4. **Fluid Engine Dual-Grid Mobile Pitfall (Squarespace):** Squarespace Mobile View maintains independent block positions; desktop updates do **not** guarantee correct mobile stacking (`squarespace/36` placed the hero image *above* H1/CTA until checked manually).
5. **Untouched Template Sub-Sections:** In compact `₹0` demonstrations focusing on editorial/SEO verification, untouched lower blocks or secondary starter pages retain starter placeholder copy (`Leadsult Consulting` in Wix, `Homura` in Webflow, `Altaloma Soap` sub-pages in Squarespace). On a commercial client delivery, `100%` of template sections, outbound author URLs (`https://homura.webflow.io/`), and sitemaps must be purged or hidden (`no public site launched here`).

## 3. External Showcase vs. Direct Implementation Boundary (`Section 17`)
- Read-only telemetry (`RankX`, `Playwright + axe-core`, `Lighthouse 12.6.1`) in `showcase-observation/` comes from third-party official template URLs (`coolvia.webflow.io`, `altaloma-fluid-demo.squarespace.com`, `wix.com/website-template/view/html/wh-1169`) and **must never be reported as Quadvexa implementation performance or client outcomes**.
- External Google Search Console, Bing Webmaster, GA4, CrUX 28-day field Core Web Vitals, real contact email delivery (`SPF/DKIM`), and server-log IP verification (`check-crawlers` tested UA strings only) remain **`UNVERIFIED` / `NOT APPLICABLE`** in `DEMO-05`.
- Because free/trial Contact Forms (`wix/65`, `squarespace/39`) lack out-of-the-box opt-in privacy checkboxes and custom code embeds (`head` consent banners) sit behind paid tiers on Webflow/Squarespace/Wix, **opt-in telemetry consent gating cannot be implemented on unpaid plans**.
