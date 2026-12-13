# Platform-Specific SEO, GEO & AEO Standard Operating Procedures (`Wix`, `Webflow`, `Squarespace`)

**Extension To:** CLIENT-DELIVERY-WORKFLOW.md (internal client delivery standard — see [central portfolio](https://github.com/quadvexa-technologies/seo-geo-aeo-portfolio)) (`Step 5`, `Step 9`, `Step 10`, `Step 11`)  
**Verified Against:** `DEMO-05A` (Wix Harmony), `DEMO-05B` (Webflow Designer/Dashboard), `DEMO-05C` (Squarespace 7.1 Fluid Engine) — `2026-12-12`

---

## 1. Universal Pre-Edit Guardrails (All Hosted Builders)
1. **Confirm Staging/Safety Isolation First:** Never edit or click `Publish` on a live production domain until a **site duplicate / Webflow backup snapshot (`Shift+Cmd+S`)** is saved AND pre-release baseline checks (`RankX`, `Playwright`, `Lighthouse`) are archived.
2. **Purge Template Leakage Early:** Templates routinely ship **hardcoded outbound links** (e.g., `https://homura.webflow.io/` in Webflow `Get Started` CTA) and **residual brand copy** (`Leadsult Consulting`, `Altaloma Soap`). Audit every link, modal, footer, and untouched sub-page in `crawl-site.mjs` and DOM sweeps before go-live.
3. **Always Run External Verification Post-Publish:** Never trust Wix SEO Checklist (`X/11`), Webflow `Audits (U)` (`No issues found`), or Squarespace `SEO Score` (`X/Y`) as sufficient QA — all three missed real accessibility, LCP lazy-hero, outbound template link, or structured-data issues in hands-on tests.

---

## 2. Wix SOP (`Harmony / Studio / Editor`)

### A. Pre-Upgrade & Editor Configuration (`0` Upgrade Dependencies)
1. Navigate `SEO & GEO > Site Overview` and ensure development staging keeps **`Let search engines index your site = OFF`** until client go-live (`wix/41b`).
2. For each key page (`Page SEO Settings`):
   - Set unique **Title tag** (`~50–60` chars) and **Meta description** (`~140–155` chars) (`Basics` tab, `wix/35, 36`).
   - Verify **Social Share** (`og:title`, `og:description`, custom `1200x630` `og:image`) matches visible page identity (`wix/37`).
   - Configure **Additional Meta Tags** (`rel="canonical"`) and **Robots Meta Tag** (`noindex` on `/thank-you` / internal cards; preserve snippet flexibility on public money pages — zero accidental `nosnippet` or `max-snippet:0`, `wix/33, 34`).
   - Open **Advanced > Structured Data Markup > + Add New Markup** and inject verified JSON-LD (`Organization` w/ exact `NAP`, verified `sameAs` ONLY, `WebSite`, page `Service`/`WebPage` schema matching raw copy — `wix/29..32`).
3. Clean on-canvas semantics & media:
   - Use **Text Options > Heading Tag** to guarantee one literal `<h1>` followed sequentially by `<h2>`/`<h3>` (`wix/55, 55b`).
   - Run **ALT text wizard** (`wix/51..53`) across raster photos, verify decorative SVGs/masks cleanly, and manually replace unhelpful filenames (`_DSC...`).
   - Inspect **Mobile Editor** (`<= 390px`) and header hamburger menu (`wix/63..65b`) for hidden elements or horizontal scroll.
   - Add an explicit **Privacy Policy checkbox + link** to any Wix Contact Form missing opt-in disclosures (`wix/65`).

### B. Post-Upgrade / Pre-Launch Checklist (`Custom Domain Connected`)
1. Switch `Let search engines index your site` **ON** cleanly at launch.
2. Open **URL Redirect Manager** (`wix/43`): import verified legacy `301` redirect map, verifying zero chains.
3. Open **Robots.txt Editor** (`wix/45`): preserve default WordPress/Wix asset allows while documenting explicit AI search (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) vs training policy. (Optionally review `llms.txt` `wix/46` — never treat as an SEO replacement.)
4. Audit any third-party marketing/analytics embeds under Paid Plan Custom Code to enforce **pre-consent cookie/tracking blocking** (`T08` standard).
5. Run live `RankX` (`audit-page.mjs`, `crawl-site.mjs`, `check-sitemap.mjs`, `check-crawlers.mjs --live`), `Playwright + axe-core` (`desktop + mobile`), and 3x matched **Lighthouse**.

---

## 3. Webflow SOP (`Designer + Site Settings`)

### A. Mandatory Starter/Staging Safety Check (CRITICAL)
1. **BEFORE clicking `Publish` anywhere in Designer:** Open `Dashboard > Site Settings > SEO` (`webflow/47b`) and confirm a Site Plan is active OR toggle **`Disable Webflow subdomain indexing`** cleanly so `.webflow.io` staging **never leaks into Google** with `index` enabled!
2. Avoid publishing password-less public `.webflow.io` URLs if an Enterprise `Make staging private` or Site Plan password gate isn't configured (`webflow/48d`).

### B. Designer & Asset Remediation
1. **Check Every Above-the-Fold Image `Load` Attribute (`webflow/30..33b`):** Webflow templates frequently ship hero backgrounds on `Lazy: loads on scroll`. Switch the primary LCP hero image explicitly to **`Eager: loads with page`** (`loading="eager"`) and assign **`Custom description`** alt text (native `Audits (U)` misses this LCP defect!).
2. **Audit Every Template Button/Nav `href` (`webflow/40e`):** Inspect Navigator elements for hardcoded template preview URLs (e.g., `https://homura.webflow.io/`) and point every CTA cleanly to real internal pages (`#`, `/contact`, etc.).
3. **Preserve Semantic Heading Hierarchy & Class Discipline:** Inspect `<h1>` -> `<h2>` -> `<h3>` in Designer Element Settings (`Tag` panel `webflow/35b..36`) and reserve clear reserved hero heights to maintain **`CLS = 0`**.
4. **CMS Collection Hygiene (`webflow/41..42`):** Remember CMS collections (e.g., `Blog Posts`) generate `/post/...` template routes unlocked even on Starter — populate clean meta bindings (`Title`, `Description`, `OG Image`) on Collection Template Settings and mark thin/unused collections `Sitemap indexing: Off`.
5. **GDP-Safe Font Hosting (`webflow/46c`):** Read `Site Settings > Fonts` GDPR alert — prefer uploading self-hosted `.woff2` font files over external Google Fonts API calls when privacy compliance requires zero visitor IP leakage.

### C. Paid Site Plan Release Activation (`Site Settings`)
1. Open **`Site Settings > Custom code`** (and/or page `<head>` `webflow/23, 50b`) to add validated unified JSON-LD `@graph` (`Organization`, `WebSite`, `BreadcrumbList`, `Service`) and strictly **consent-gated** analytics scripts.
2. Open **`Site Settings > Publishing`** (`webflow/48d, 49`): enable `Minify HTML`, `Minify CSS`, `Minify JS`, `Asynchronously load JS`, configure **`301 redirects`** (testing single-hop accuracy), and attach the client's canonical custom domain (`https://example.com` + `www` `301` -> default).
3. Open **`Site Settings > SEO`** (`webflow/47b, 47c`): confirm `Disable Webflow subdomain indexing` stays **ON**, enable `Auto-generate sitemap` (after setting utility pages `Sitemap indexing: Off`), set **Global canonical tag URL**, and author intentional **`robots.txt`** rules separating AI Search vs Training crawlers (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`).
4. Run full external `RankX` + `Playwright + axe-core` + `Lighthouse` post-publish suite.

---

## 4. Squarespace SOP (`7.1 / Fluid Engine`)

### A. Pre-Upgrade Trial / Staging Configuration
1. Verify `Settings > Website > Site Availability` remains **`Private`** during drafting (`Password Protected` with strong shared QA password only if client stakeholders require live preview post-upgrade — `squarespace/08`).
2. **Title & Meta Hierarchy (`squarespace/18b, 24, 26b`):**
   - Remember **Home** ignores page-level `SEO Title` when `Website > SEO SETTINGS > Search appearance > Home` is active — set the exact homepage title & site description cleanly in the global `Home` Search Appearance tab (`squarespace/19b`).
   - Edit all secondary pages (`About`, `Services`, `Contact`) under `Page Settings > SEO` (`100` ch title, `400` ch description) and toggle **`Hide Page from Search Results`** ON for `/thank-you`, legal utilities, or duplicate drafts (`squarespace/26b`).
3. **Stage Migrations Early (`URL Mappings` Unlocked Free · `squarespace/14b`):** Open `Settings > Developer Tools > URL Mappings` and stage exact `301` redirect lines (`/old-slug -> /new-slug 301`) prior to upgrade.
4. **Fluid Engine Desktop & Mobile Audit (`Mandatory Dual-Grid Edit` · `squarespace/36`):**
   - Update Header Site Title (`Cedar & Stone Interiors`), swap placeholder logos (`favicon` + `Social Sharing Image`), verify one `<h1>` per page (`squarespace/30..34`), set descriptive **`IMAGE ALT TEXT`** AND clean **`ALTERNATE FILENAME`** slugs (`squarespace/35b..35d`).
   - Click **`Mobile View`** on **every single modified page** and reorder/resize Fluid Engine blocks manually — because desktop coordinates never auto-reflow mobile block order (`Hero Image` often sits *above* `H1`/CTA unless re-stacked!).
5. **Contact Form Privacy & UX (`squarespace/39`):** Add explicit Consent/Privacy Policy acceptance text + `/privacy` link cleanly inside the Contact Form block (default forms include zero consent opt-in).
6. **Optional `/llms.txt` Authoring (`squarespace/21b`):** Populate concise factual identity/URLs in native `SEO SETTINGS > LLMS.txt` ONLY as an optional AI convenience aid (never treat it as structured data).

### B. Post-Upgrade Activation & Explicit Limits Check (`Core / Business+`)
1. Open `Pages > Custom Code > Code Injection` (`<head>`, `squarespace/28`) to add unified JSON-LD `@graph` (`Organization` + `WebSite` — watch carefully to avoid duplicating Squarespace's native minimal Organization microdata/JSON-LD) and consent-gated analytics.
2. Open `Settings > Website > Crawlers` (`squarespace/10`): ensure **`Block Search Engine Crawlers` is OFF** and record the client's explicit choice on the binary **`Block Known Artificial Intelligence Crawlers`** toggle — documenting clearly in `05-implementation-completion-report.md` that Squarespace **cannot split AI Search vs AI Training crawlers via raw `robots.txt`**.
3. Run full post-publish `RankX` (`audit-page`, `crawl-site`, `check-sitemap`, `check-crawlers --live`), `Playwright + axe-core` (`Desktop + Mobile`), and `Lighthouse` checks.
