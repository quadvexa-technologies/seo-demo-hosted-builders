import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createRequire } from 'node:module';

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);

const playwrightPkgPath = process.env.PLAYWRIGHT_PKG || 'playwright';
const lighthouseCli = process.env.LIGHTHOUSE_CLI || '';
const axeSourcePath = process.env.AXE_PATH || '';
const rankxDir = process.env.RANKX_DIR || '';

const { chromium } = require(playwrightPkgPath);

const DEMO_ROOT = process.env.DEMO_OUT_DIR || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'evidence', 'live-runs');

const TARGETS = [
  {
    platform: 'webflow',
    label: 'Webflow Official Showcase (Coolvia)',
    url: 'https://coolvia.webflow.io/',
    origin: 'https://coolvia.webflow.io',
    outDir: path.join(DEMO_ROOT, 'webflow', 'showcase-observation'),
    runLighthouse: true,
    isWrapper: false,
  },
  {
    platform: 'squarespace',
    label: 'Squarespace Official Showcase (Altaloma Fluid Demo)',
    url: 'https://altaloma-fluid-demo.squarespace.com/',
    origin: 'https://altaloma-fluid-demo.squarespace.com',
    outDir: path.join(DEMO_ROOT, 'squarespace', 'showcase-observation'),
    runLighthouse: true,
    isWrapper: false,
  },
  {
    platform: 'wix',
    label: 'Wix Official Template Viewer (wh-1169)',
    url: 'https://www.wix.com/website-template/view/html/wh-1169',
    origin: 'https://www.wix.com',
    outDir: path.join(DEMO_ROOT, 'wix', 'showcase-observation'),
    runLighthouse: false,
    isWrapper: true,
  },
];

async function runNodeScript(scriptPath, args, timeoutMs = 60000) {
  try {
    const { stdout, stderr } = await execFileAsync(process.execPath, [scriptPath, ...args], {
      timeout: timeoutMs,
      maxBuffer: 10 * 1024 * 1024,
      windowsHide: true,
    });
    return { exitCode: 0, stdout, stderr };
  } catch (err) {
    return {
      exitCode: typeof err.code === 'number' ? err.code : 1,
      stdout: err.stdout || '',
      stderr: err.stderr || String(err.message || err),
    };
  }
}

function safeParseJson(str) {
  try {
    return JSON.parse(str);
  } catch {
    return { raw: str };
  }
}

async function fetchTextHead(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.8',
      },
    });
    const text = await res.text();
    const headers = {};
    for (const [k, v] of res.headers.entries()) {
      headers[k.toLowerCase()] = v;
    }
    return {
      ok: res.ok,
      status: res.status,
      finalUrl: res.url,
      headers,
      bodyLength: Buffer.byteLength(text, 'utf8'),
      bodySample: text.slice(0, 6000),
      fullText: text,
    };
  } catch (err) {
    return { ok: false, error: String(err) };
  } finally {
    clearTimeout(timer);
  }
}

async function inspectRenderedDom(browser, url, outDir, prefix, axeSource) {
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await desktopContext.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedAssets = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));
  page.on('response', (res) => {
    if (res.status() >= 400) {
      failedAssets.push({ url: res.url(), status: res.status(), type: res.request().resourceType() });
    }
  });

  let navStatus = null;
  let navHeaders = {};
  let finalUrl = url;
  try {
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => {
      return await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    });
    if (resp) {
      navStatus = resp.status();
      navHeaders = resp.headers();
      finalUrl = resp.url();
    }
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(outDir, `${prefix}-desktop.png`), fullPage: false });

    const domAudit = await page.evaluate(() => {
      const getMeta = (sel) => document.querySelector(sel)?.getAttribute('content') || null;
      const headings = Array.from(document.querySelectorAll('h1,h2,h3')).map((el) => ({
        tag: el.tagName.toLowerCase(),
        text: (el.innerText || el.textContent || '').trim().slice(0, 120),
      }));
      const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
        src: (img.currentSrc || img.getAttribute('src') || '').slice(0, 160),
        alt: img.getAttribute('alt'),
        loading: img.getAttribute('loading'),
        widthAttr: img.getAttribute('width'),
        heightAttr: img.getAttribute('height'),
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        hasSrcset: Boolean(img.getAttribute('srcset')),
      }));
      const jsonLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((s) => {
        try {
          const parsed = JSON.parse(s.textContent || '{}');
          return { valid: true, types: parsed['@type'] || (parsed['@graph'] ? parsed['@graph'].map((x) => x['@type']) : null), raw: s.textContent.slice(0, 800) };
        } catch (e) {
          return { valid: false, error: String(e) };
        }
      });
      const iframes = Array.from(document.querySelectorAll('iframe')).map((f) => ({
        id: f.id || null,
        title: f.title || null,
        src: f.getAttribute('src') || null,
      }));
      const textContent = (document.body?.innerText || '').trim();
      return {
        htmlLang: document.documentElement.getAttribute('lang') || null,
        title: document.title || null,
        metaDescription: getMeta('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null,
        robotsMeta: getMeta('meta[name="robots"]'),
        ogTitle: getMeta('meta[property="og:title"]'),
        ogDescription: getMeta('meta[property="og:description"]'),
        ogImage: getMeta('meta[property="og:image"]'),
        viewportMeta: getMeta('meta[name="viewport"]'),
        hasMainLandmark: Boolean(document.querySelector('main, [role="main"]')),
        h1Count: document.querySelectorAll('h1').length,
        headings: headings.slice(0, 20),
        imgTotal: imgs.length,
        imgMissingAlt: imgs.filter((i) => i.alt === null || i.alt.trim() === '').length,
        imgLazyFirst: imgs.length > 0 ? imgs[0].loading : null,
        imgSample: imgs.slice(0, 10),
        jsonLdCount: jsonLd.length,
        jsonLd,
        iframeCount: iframes.length,
        iframes: iframes.slice(0, 5),
        renderedTextLength: textContent.length,
        renderedTextSnippet: textContent.slice(0, 400).replace(/\s+/g, ' '),
        horizontalOverflowPx: document.documentElement.scrollWidth - window.innerWidth,
      };
    });

    await page.addScriptTag({ content: axeSource });
    const axeResults = await page.evaluate(async () => {
      if (!window.axe) return { error: 'axe missing' };
      const res = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } });
      return {
        violationsCount: res.violations.length,
        passesCount: res.passes.length,
        incompleteCount: res.incomplete.length,
        violations: res.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodesCount: v.nodes.length,
          sampleTarget: v.nodes[0]?.target || null,
        })),
      };
    });

    await desktopContext.close();

    // Mobile check
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const mPage = await mobileContext.newPage();
    await mPage.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => {
      await mPage.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    });
    await mPage.waitForTimeout(1500);
    await mPage.screenshot({ path: path.join(outDir, `${prefix}-mobile.png`), fullPage: false });
    const mobileOverflow = await mPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      horizontalOverflowPx: document.documentElement.scrollWidth - window.innerWidth,
    }));
    await mobileContext.close();

    return {
      navStatus,
      finalUrl,
      xRobotsTag: navHeaders['x-robots-tag'] || null,
      cacheControl: navHeaders['cache-control'] || null,
      serverHeader: navHeaders['server'] || null,
      domAudit,
      axeResults,
      mobileOverflow,
      consoleErrors: consoleErrors.slice(0, 10),
      pageErrors: pageErrors.slice(0, 10),
      failedAssets: failedAssets.slice(0, 10),
    };
  } catch (err) {
    await desktopContext.close().catch(() => {});
    return { error: String(err), navStatus, finalUrl };
  }
}

async function runLighthouseAudit(url, formFactor, chromePath, outJsonPath) {
  const args = [
    lighthouseCli,
    url,
    '--output=json',
    `--output-path=${outJsonPath}`,
    '--only-categories=performance,accessibility,best-practices,seo',
    '--quiet',
    '--chrome-flags=--headless=new --no-sandbox --disable-gpu',
  ];
  if (formFactor === 'desktop') {
    args.push('--preset=desktop');
  }
  const env = { ...process.env, CHROME_PATH: chromePath };
  try {
    await execFileAsync(process.execPath, args, { env, timeout: 120000, maxBuffer: 15 * 1024 * 1024, windowsHide: true });
    const raw = JSON.parse(await fs.readFile(outJsonPath, 'utf8'));
    const cats = raw.categories || {};
    const audits = raw.audits || {};
    const seoFailures = Object.values(audits)
      .filter((a) => {
        const ref = raw.categories?.seo?.auditRefs?.find((r) => r.id === a.id);
        return ref && ref.weight > 0 && a.score !== null && a.score < 1;
      })
      .map((a) => ({ id: a.id, title: a.title, score: a.score, displayValue: a.displayValue || null }));

    return {
      status: 'OK',
      formFactor,
      finalDisplayedUrl: raw.finalDisplayedUrl || raw.finalUrl,
      scores: {
        performance: cats.performance?.score != null ? Math.round(cats.performance.score * 100) : null,
        accessibility: cats.accessibility?.score != null ? Math.round(cats.accessibility.score * 100) : null,
        bestPractices: cats['best-practices']?.score != null ? Math.round(cats['best-practices'].score * 100) : null,
        seo: cats.seo?.score != null ? Math.round(cats.seo.score * 100) : null,
      },
      metrics: {
        lcpMs: audits['largest-contentful-paint']?.numericValue ?? null,
        cls: audits['cumulative-layout-shift']?.numericValue ?? null,
        tbtMs: audits['total-blocking-time']?.numericValue ?? null,
        fcpMs: audits['first-contentful-paint']?.numericValue ?? null,
        speedIndexMs: audits['speed-index']?.numericValue ?? null,
      },
      seoWeightedFailures: seoFailures,
      runtimeError: raw.runtimeError || null,
    };
  } catch (err) {
    return { status: 'ERROR', formFactor, error: String(err.stderr || err.message || err) };
  }
}

async function main() {
  const exePath = process.env.CHROME_PATH || undefined;
  const axeSource = await fs.readFile(axeSourcePath, 'utf8');
  const browser = await chromium.launch({ ...(exePath ? { executablePath: exePath } : {}), headless: true });

  const combinedReport = {
    evidenceClassification: 'Platform Observation — External Official Showcase',
    disclaimer: 'Read-only observation of third-party vendor showcase templates. Never cite as Quadvexa implementation proof or client results.',
    capturedAt: new Date().toISOString(),
    chromiumExecutable: exePath,
    platforms: {},
  };

  try {
    for (const target of TARGETS) {
      await fs.mkdir(target.outDir, { recursive: true });
      console.log(`Auditing ${target.label}: ${target.url}`);

      const rawFetch = await fetchTextHead(target.url);
      await fs.writeFile(
        path.join(target.outDir, 'raw-fetch-headers.json'),
        JSON.stringify({
          evidenceClassification: combinedReport.evidenceClassification,
          url: target.url,
          ok: rawFetch.ok,
          status: rawFetch.status,
          finalUrl: rawFetch.finalUrl,
          headers: rawFetch.headers,
          bodyLength: rawFetch.bodyLength,
          error: rawFetch.error || null,
        }, null, 2)
      );
      if (rawFetch.fullText) {
        await fs.writeFile(path.join(target.outDir, 'raw-html.html'), rawFetch.fullText);
      }

      const robotsFetch = await fetchTextHead(`${target.origin}/robots.txt`);
      await fs.writeFile(
        path.join(target.outDir, 'robots-txt.txt'),
        robotsFetch.fullText || `STATUS: ${robotsFetch.status || robotsFetch.error}`
      );

      const llmsFetch = await fetchTextHead(`${target.origin}/llms.txt`);
      await fs.writeFile(
        path.join(target.outDir, 'llms-txt-probe.json'),
        JSON.stringify({
          evidenceClassification: combinedReport.evidenceClassification,
          url: `${target.origin}/llms.txt`,
          status: llmsFetch.status || null,
          contentType: llmsFetch.headers?.['content-type'] || null,
          preview: llmsFetch.bodySample?.slice(0, 600) || null,
          error: llmsFetch.error || null,
        }, null, 2)
      );

      const rankxAuditPage = await runNodeScript(path.join(rankxDir, 'audit-page.mjs'), [target.url, '--json']);
      await fs.writeFile(path.join(target.outDir, 'rankx-audit-page.json'), rankxAuditPage.stdout || JSON.stringify(rankxAuditPage));

      const rankxCrawlers = await runNodeScript(path.join(rankxDir, 'check-crawlers.mjs'), [target.origin, '--live', '--json'], 90000);
      await fs.writeFile(path.join(target.outDir, 'rankx-check-crawlers.json'), rankxCrawlers.stdout || JSON.stringify(rankxCrawlers));

      let rankxSitemap = { skipped: target.isWrapper ? 'www.wix.com corporate root sitemap not equivalent to single showcase site' : null };
      if (!target.isWrapper) {
        rankxSitemap = await runNodeScript(path.join(rankxDir, 'check-sitemap.mjs'), [target.origin, '--sample', '10', '--json'], 90000);
        await fs.writeFile(path.join(target.outDir, 'rankx-check-sitemap.json'), rankxSitemap.stdout || JSON.stringify(rankxSitemap));
      }

      const domAndAxe = await inspectRenderedDom(browser, target.url, target.outDir, 'showcase', axeSource);
      await fs.writeFile(
        path.join(target.outDir, 'playwright-dom-axe.json'),
        JSON.stringify({ evidenceClassification: combinedReport.evidenceClassification, url: target.url, ...domAndAxe }, null, 2)
      );

      let wixIframeObservation = null;
      if (target.platform === 'wix' && domAndAxe.domAudit?.iframes?.length) {
        const iframeSrc = domAndAxe.domAudit.iframes.find((i) => i.src && i.src.startsWith('http'))?.src;
        if (iframeSrc) {
          const iframeFetch = await fetchTextHead(iframeSrc);
          const iframeRankx = await runNodeScript(path.join(rankxDir, 'audit-page.mjs'), [iframeSrc, '--json']);
          const iframeDom = await inspectRenderedDom(browser, iframeSrc, target.outDir, 'showcase-inner', axeSource);
          const iframeOrigin = new URL(iframeSrc).origin;
          const iframeRobots = await fetchTextHead(`${iframeOrigin}/robots.txt`);
          wixIframeObservation = {
            iframeSrc,
            rawStatus: iframeFetch.status || null,
            rawHeaders: iframeFetch.headers || null,
            rankxAudit: safeParseJson(iframeRankx.stdout),
            robotsStatus: iframeRobots.status || null,
            robotsBody: (iframeRobots.fullText || '').slice(0, 1200),
            domAudit: iframeDom.domAudit || null,
            axeResults: iframeDom.axeResults || null,
            mobileOverflow: iframeDom.mobileOverflow || null,
          };
          await fs.writeFile(
            path.join(target.outDir, 'wix-inner-template-observation.json'),
            JSON.stringify({ evidenceClassification: combinedReport.evidenceClassification, ...wixIframeObservation }, null, 2)
          );
        }
      }

      const lighthouseResults = {};
      if (target.runLighthouse) {
        lighthouseResults.mobile = await runLighthouseAudit(
          target.url,
          'mobile',
          exePath,
          path.join(target.outDir, 'lighthouse-mobile.json')
        );
        lighthouseResults.desktop = await runLighthouseAudit(
          target.url,
          'desktop',
          exePath,
          path.join(target.outDir, 'lighthouse-desktop.json')
        );
      } else if (wixIframeObservation?.iframeSrc) {
        lighthouseResults.innerMobile = await runLighthouseAudit(
          wixIframeObservation.iframeSrc,
          'mobile',
          exePath,
          path.join(target.outDir, 'lighthouse-inner-mobile.json')
        );
        lighthouseResults.innerDesktop = await runLighthouseAudit(
          wixIframeObservation.iframeSrc,
          'desktop',
          exePath,
          path.join(target.outDir, 'lighthouse-inner-desktop.json')
        );
      }

      await fs.writeFile(
        path.join(target.outDir, 'lighthouse-summary.json'),
        JSON.stringify({ evidenceClassification: combinedReport.evidenceClassification, url: target.url, ...lighthouseResults }, null, 2)
      );

      combinedReport.platforms[target.platform] = {
        label: target.label,
        url: target.url,
        origin: target.origin,
        rawStatus: rawFetch.status || null,
        rawBodyLength: rawFetch.bodyLength || null,
        robotsStatus: robotsFetch.status || null,
        llmsStatus: llmsFetch.status || null,
        rankxAuditExit: rankxAuditPage.exitCode,
        rankxCrawlersExit: rankxCrawlers.exitCode,
        domSummary: domAndAxe.domAudit ? {
          title: domAndAxe.domAudit.title,
          h1Count: domAndAxe.domAudit.h1Count,
          canonical: domAndAxe.domAudit.canonical,
          robotsMeta: domAndAxe.domAudit.robotsMeta,
          imgMissingAlt: domAndAxe.domAudit.imgMissingAlt,
          imgTotal: domAndAxe.domAudit.imgTotal,
          imgLazyFirst: domAndAxe.domAudit.imgLazyFirst,
          jsonLdCount: domAndAxe.domAudit.jsonLdCount,
          renderedTextLength: domAndAxe.domAudit.renderedTextLength,
          desktopOverflowPx: domAndAxe.domAudit.horizontalOverflowPx,
          mobileOverflowPx: domAndAxe.mobileOverflow?.horizontalOverflowPx ?? null,
        } : { error: domAndAxe.error || 'failed' },
        axeViolationsCount: domAndAxe.axeResults?.violationsCount ?? null,
        wixInnerTemplate: wixIframeObservation ? {
          iframeSrc: wixIframeObservation.iframeSrc,
          rawStatus: wixIframeObservation.rawStatus,
          robotsStatus: wixIframeObservation.robotsStatus,
          title: wixIframeObservation.domAudit?.title,
          h1Count: wixIframeObservation.domAudit?.h1Count,
          canonical: wixIframeObservation.domAudit?.canonical,
          robotsMeta: wixIframeObservation.domAudit?.robotsMeta,
          imgMissingAlt: wixIframeObservation.domAudit?.imgMissingAlt,
          imgTotal: wixIframeObservation.domAudit?.imgTotal,
          imgLazyFirst: wixIframeObservation.domAudit?.imgLazyFirst,
          jsonLdCount: wixIframeObservation.domAudit?.jsonLdCount,
          axeViolationsCount: wixIframeObservation.axeResults?.violationsCount ?? null,
        } : null,
        lighthouse: lighthouseResults,
      };
    }

    await fs.writeFile(
      path.join(DEMO_ROOT, 'comparative-assessment', 'showcase-observation-summary.json'),
      JSON.stringify(combinedReport, null, 2)
    );
    console.log('DONE showcase observation summary.');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
