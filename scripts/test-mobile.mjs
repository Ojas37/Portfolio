import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium, devices } from "@playwright/test";

const PORT = 3100;
const BASE_URL = process.env.TEST_URL || `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.resolve(process.cwd(), "screenshots");
fs.mkdirSync(OUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: "320x568", width: 320, height: 568 },
  { name: "360x800", width: 360, height: 800 },
  { name: "375x667", width: 375, height: 667 },
  { name: "390x844", width: 390, height: 844 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1024x768", width: 1024, height: 768 },
];

const THEMES = ["light", "dark"];

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    window.localStorage.setItem("ojas-neve-theme", t);
    if (t === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, theme);
  await page.waitForTimeout(250);
}

async function auditOverflow(page) {
  return page.evaluate(() => {
    const innerWidth = window.innerWidth;
    const scrollWidth = document.documentElement.scrollWidth;
    const offenders = [];
    if (scrollWidth > innerWidth + 1) {
      const all = Array.from(document.querySelectorAll("body *"));
      for (const el of all) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.right > innerWidth + 1 || rect.left < -1) {
          const style = window.getComputedStyle(el);
          if (style.position === "fixed" || style.overflowX === "auto" || style.overflowX === "scroll") {
            continue;
          }
          offenders.push({
            tag: el.tagName.toLowerCase(),
            className: typeof el.className === "string" ? el.className.slice(0, 80) : "",
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            text: (el.textContent || "").trim().slice(0, 40),
          });
          if (offenders.length >= 6) break;
        }
      }
    }
    const h1 = document.querySelector("h1");
    const h1Rect = h1 ? h1.getBoundingClientRect() : null;
    const h1Clipped = h1Rect ? h1Rect.right > innerWidth + 1 || h1Rect.left < -1 : false;
    return { innerWidth, scrollWidth, overflow: scrollWidth > innerWidth + 1, h1Clipped, offenders };
  });
}

async function run() {
  let serverProc = null;
  if (!process.env.TEST_URL) {
    serverProc = spawn("npx", ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
      stdio: "pipe",
      shell: true,
    });
    await waitForServer(BASE_URL);
  }

  const browser = await chromium.launch({ headless: true });
  const results = [];
  let hasFailure = false;

  try {
    // 1. Standard viewport x theme matrix
    for (const vp of VIEWPORTS) {
      for (const theme of THEMES) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        await page.addInitScript((t) => {
          window.localStorage.setItem("ojas-neve-theme", t);
        }, theme);
        await page.goto(BASE_URL, { waitUntil: "networkidle" });
        await setTheme(page, theme);

        // Scroll briefly through page so lazy/whileInView elements settle to visible
        const maxScroll = await page.evaluate(() => document.body.scrollHeight);
        for (let y = 0; y <= maxScroll; y += Math.max(400, vp.height)) {
          await page.evaluate((pos) => window.scrollTo(0, pos), y);
          await page.waitForTimeout(80);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(250);

        const audit = await auditOverflow(page);
        if (audit.overflow || audit.h1Clipped) {
          hasFailure = true;
        }
        results.push({ label: vp.name, theme, ...audit });

        // Capture full-page + hero-above-fold screenshots
        await page.screenshot({
          path: path.join(OUT_DIR, `hero-${vp.name}-${theme}.png`),
          fullPage: false,
        });
        await page.screenshot({
          path: path.join(OUT_DIR, `full-${vp.name}-${theme}.png`),
          fullPage: true,
        });

        await context.close();
      }
    }

    // 2. Touch device emulations: iPhone 13 & Pixel 7
    for (const deviceName of ["iPhone 13", "Pixel 7"]) {
      const desc = devices[deviceName];
      const slug = deviceName.toLowerCase().replace(/\s+/g, "-");
      for (const theme of THEMES) {
        const context = await browser.newContext({
          ...desc,
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        await page.addInitScript((t) => {
          window.localStorage.setItem("ojas-neve-theme", t);
        }, theme);
        await page.goto(BASE_URL, { waitUntil: "networkidle" });
        await setTheme(page, theme);
        await page.waitForTimeout(250);

        const audit = await auditOverflow(page);
        if (audit.overflow || audit.h1Clipped) {
          hasFailure = true;
        }
        results.push({ label: deviceName, theme, ...audit });

        await page.screenshot({
          path: path.join(OUT_DIR, `device-${slug}-${theme}.png`),
          fullPage: false,
        });
        await context.close();
      }
    }

    // 3. Interactive mobile checks: drawer, ProjectModal, CertificateLightbox, CommandPalette
    const mobCtx = await browser.newContext({
      viewport: { width: 375, height: 667 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
    });
    const mobPage = await mobCtx.newPage();
    await mobPage.goto(BASE_URL, { waitUntil: "networkidle" });
    await setTheme(mobPage, "light");

    // Mobile drawer
    await mobPage.getByRole("button", { name: "Open navigation menu" }).click();
    await mobPage.waitForTimeout(300);
    await mobPage.screenshot({ path: path.join(OUT_DIR, "interactive-drawer-375-light.png") });
    await mobPage.keyboard.press("Escape");
    await mobPage.waitForTimeout(200);

    // ProjectModal bottom sheet
    await mobPage.getByRole("button", { name: /Details/i }).first().click();
    await mobPage.waitForTimeout(350);
    await mobPage.screenshot({ path: path.join(OUT_DIR, "interactive-project-modal-375.png") });
    await mobPage.keyboard.press("Escape");
    await mobPage.waitForTimeout(250);

    // CertificateLightbox (landscape + portrait)
    await mobPage.getByRole("button", { name: "View proof" }).first().click();
    await mobPage.waitForTimeout(350);
    await mobPage.screenshot({ path: path.join(OUT_DIR, "interactive-lightbox-375.png") });
    await mobPage.keyboard.press("Escape");
    await mobPage.waitForTimeout(250);

    // CommandPalette via drawer Search button
    await mobPage.getByRole("button", { name: "Open navigation menu" }).click();
    await mobPage.waitForTimeout(200);
    await mobPage.getByRole("button", { name: "Search" }).click();
    await mobPage.waitForTimeout(350);
    const inputFontSize = await mobPage.evaluate(() => {
      const inp = document.querySelector('input[aria-label="Search commands"]');
      return inp ? window.getComputedStyle(inp).fontSize : "missing";
    });
    await mobPage.screenshot({ path: path.join(OUT_DIR, "interactive-palette-375.png") });
    console.log("Command palette input font-size on 375px:", inputFontSize);
    await mobCtx.close();

    // Summary table
    console.log("\n=== MOBILE OVERFLOW AUDIT ===");
    for (const r of results) {
      const status = r.overflow ? "OVERFLOW" : r.h1Clipped ? "H1_CLIPPED" : "PASS";
      console.log(
        `${r.label.padEnd(12)} ${r.theme.padEnd(6)} inner=${r.innerWidth} scroll=${r.scrollWidth} => ${status}`,
      );
      if (r.offenders.length > 0) {
        console.log("   offenders:", JSON.stringify(r.offenders));
      }
    }

    if (hasFailure) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
    if (serverProc) {
      if (process.platform === "win32" && serverProc.pid) {
        spawn("taskkill", ["/pid", String(serverProc.pid), "/t", "/f"], { stdio: "ignore" });
      } else {
        serverProc.kill("SIGTERM");
      }
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
