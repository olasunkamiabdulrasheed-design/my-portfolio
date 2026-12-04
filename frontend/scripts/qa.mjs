import { chromium } from "playwright-core";
import { existsSync, mkdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const base = process.env.QA_BASE_URL ?? "http://localhost:3000";
const outDir = process.env.QA_OUT_DIR
  ? path.resolve(process.env.QA_OUT_DIR)
  : path.join(os.tmpdir(), "portfolio-qa");

mkdirSync(outDir, { recursive: true });

const chromeCandidates = [
  process.env.CHROME_PATH,
  process.env.PROGRAMFILES &&
    path.join(process.env.PROGRAMFILES, "Google/Chrome/Application/chrome.exe"),
  process.env["PROGRAMFILES(X86)"] &&
    path.join(
      process.env["PROGRAMFILES(X86)"],
      "Google/Chrome/Application/chrome.exe",
    ),
  process.env["PROGRAMFILES(X86)"] &&
    path.join(
      process.env["PROGRAMFILES(X86)"],
      "Microsoft/Edge/Application/msedge.exe",
    ),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const chrome = chromeCandidates.find((candidate) => existsSync(candidate));

if (!chrome) {
  throw new Error(
    `No Chrome/Edge binary found. Set CHROME_PATH to an existing browser.\nChecked:\n${chromeCandidates.join("\n")}`,
  );
}

const browser = await chromium.launch({ executablePath: chrome, headless: true });
const results = [];
const errors = [];

async function newPage(viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`[console] ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`[pageerror] ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) {
      errors.push(`[http ${response.status()}] ${response.url()}`);
    }
  });
  return { context, page };
}

async function revealAll(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    const max = document.body.scrollHeight;
    for (let y = 0; y < max; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 90));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((resolve) => setTimeout(resolve, 400));
    window.scrollTo(0, 0);
    await new Promise((resolve) => setTimeout(resolve, 500));
  });
}

// Desktop home
{
  const { context, page } = await newPage({ width: 1440, height: 1000 });
  const response = await page.goto(base, { waitUntil: "networkidle" });
  results.push(`home status ${response.status()}`);
  await revealAll(page);
  await page.screenshot({ path: path.join(outDir, "home-desktop.png"), fullPage: true });

  await page.locator("#about").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "home-about.png") });

  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "home-projects.png") });

  await page.locator("#lab").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "home-lab.png") });

  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(outDir, "home-contact.png") });

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);

  // Mode toggle
  await page.getByRole("button", { name: "Client" }).first().click();
  await page.waitForTimeout(300);
  results.push(`mode after click: ${await page.evaluate(() => document.documentElement.dataset.mode)}`);
  await page.screenshot({ path: path.join(outDir, "home-client-mode.png") });
  await page.getByRole("button", { name: "Recruiter" }).first().click();
  await page.waitForTimeout(200);

  await context.close();
}

// Engineering lab
{
  const { context, page } = await newPage({ width: 1440, height: 1000 });
  await page.goto(`${base}/lab`, { waitUntil: "networkidle" });
  await page.locator("#terminal-input").scrollIntoViewIfNeeded();
  await page.locator("#terminal-input").fill("projects");
  await page.locator("#terminal-input").press("Enter");
  await page.waitForTimeout(300);
  const terminalText = await page.locator('[aria-label="Terminal output"]').innerText();
  results.push(`terminal has slugs: ${terminalText.includes("fashion-design-website")}`);
  await page.locator("#terminal-input").fill("mode client");
  await page.locator("#terminal-input").press("Enter");
  await page.waitForTimeout(300);
  results.push(`terminal mode command: ${await page.evaluate(() => document.documentElement.dataset.mode)}`);
  await page.locator("#terminal-input").fill("mode recruiter");
  await page.locator("#terminal-input").press("Enter");

  await page.getByRole("button", { name: /Logistics Website/i }).first().click();
  await page.waitForTimeout(300);
  const layer = await page
    .locator('[aria-live="polite"]')
    .filter({ hasText: "Selected layer" })
    .first()
    .innerText();
  results.push(`explorer layer updated: ${layer.includes("Browser")}`);
  await page.screenshot({ path: path.join(outDir, "lab-desktop.png"), fullPage: true });
  await context.close();
}

// Inquiry form
{
  const { context, page } = await newPage({ width: 1440, height: 1000 });
  await page.goto(`${base}/contact`, { waitUntil: "networkidle" });
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Prepare inquiry" }).click();
  await page.waitForTimeout(300);
  results.push(`form validation errors: ${await page.locator("#contact p.text-rose-300").count()}`);

  await page.locator("#inquiry-name").fill("QA Tester");
  await page.locator("#inquiry-email").fill("qa@example.com");
  await page.locator("#inquiry-message").fill("This is a test inquiry with enough detail to pass validation.");
  await page.locator('#contact input[type="checkbox"]').check();
  await page.getByRole("button", { name: "Prepare inquiry" }).click();
  await page.waitForTimeout(300);
  results.push(`draft state: ${await page.getByText("Your email draft is ready.").isVisible()}`);
  await page.screenshot({ path: path.join(outDir, "contact-form-draft.png") });
  await context.close();
}

// Projects index + filters
{
  const { context, page } = await newPage({ width: 1440, height: 1000 });
  const response = await page.goto(`${base}/work`, { waitUntil: "networkidle" });
  results.push(`projects status ${response.status()}`);
  await revealAll(page);
  await page.screenshot({ path: path.join(outDir, "projects-desktop.png"), fullPage: true });

  results.push(`project cards: ${await page.locator('a[aria-label^="View case study"]').count()}`);
  await page.getByRole("button", { name: /^Commerce/ }).click();
  await page.waitForTimeout(500);
  results.push(`commerce filtered cards: ${await page.locator('a[aria-label^="View case study"]').count()}`);
  await page.getByRole("button", { name: /^All/ }).click();
  await page.waitForTimeout(300);
  await context.close();
}

// Project detail
{
  const { context, page } = await newPage({ width: 1440, height: 1000 });
  const response = await page.goto(`${base}/work/logistics-website`, { waitUntil: "networkidle" });
  results.push(`detail status ${response.status()}`);
  await revealAll(page);
  await page.screenshot({ path: path.join(outDir, "project-detail.png"), fullPage: true });
  results.push(`detail h1: ${await page.locator("h1").first().innerText()}`);
  const nextHref = await page.locator('a[href^="/work/"]').last().getAttribute("href");
  results.push(`next project href: ${nextHref}`);
  await context.close();
}

// Dedicated pages
{
  const { context, page } = await newPage({ width: 1440, height: 900 });
  for (const route of [
    "/about",
    "/skills",
    "/experience",
    "/work",
    "/lab",
    "/services",
    "/contact",
  ]) {
    const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    results.push(`${route} status ${response.status()}`);
  }
  await context.close();
}

// 404
{
  const { context, page } = await newPage({ width: 1440, height: 900 });
  const response = await page.goto(`${base}/work/does-not-exist`, { waitUntil: "networkidle" });
  results.push(`404 status ${response.status()}`);
  results.push(`404 copy: ${await page.getByText("This page is not part of the build.").isVisible()}`);
  await page.screenshot({ path: path.join(outDir, "not-found.png") });
  await context.close();
}

// Mobile home
{
  const { context, page } = await newPage({ width: 390, height: 844 });
  await page.goto(base, { waitUntil: "networkidle" });
  await revealAll(page);
  await page.screenshot({ path: path.join(outDir, "home-mobile.png"), fullPage: true });

  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.waitForTimeout(400);
  results.push(`mobile menu visible: ${await page.locator("#mobile-navigation").isVisible()}`);
  await page.screenshot({ path: path.join(outDir, "mobile-menu.png") });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  results.push(`mobile menu closed: ${!(await page.locator("#mobile-navigation").isVisible())}`);

  for (const route of [
    "/",
    "/about",
    "/skills",
    "/experience",
    "/work",
    "/work/logistics-website",
    "/lab",
    "/services",
    "/contact",
  ]) {
    await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    results.push(`mobile overflow ${route}: ${overflow}`);
  }

  await context.close();
}

// Tablet
{
  const { context, page } = await newPage({ width: 820, height: 1180 });
  await page.goto(base, { waitUntil: "networkidle" });
  await revealAll(page);
  await page.screenshot({ path: path.join(outDir, "home-tablet.png"), fullPage: true });
  await context.close();
}

// Link audit
{
  const { context, page } = await newPage({ width: 1440, height: 900 });
  await page.goto(base, { waitUntil: "networkidle" });
  await revealAll(page);
  const imageAudit = await page.locator("img").evaluateAll((nodes) =>
    nodes.map((node) => ({
      src: node.getAttribute("src") ?? "",
      complete: node.complete,
      naturalWidth: node.naturalWidth,
      naturalHeight: node.naturalHeight,
    })),
  );
  const brokenImages = imageAudit.filter(
    (image) => !image.complete || image.naturalWidth === 0 || image.naturalHeight === 0,
  );
  results.push(
    `broken images: ${brokenImages.length ? brokenImages.map((image) => image.src).join(", ") : "none"}`,
  );
  const hrefs = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((nodes) =>
    Array.from(new Set(nodes.map((node) => node.getAttribute("href")))),
  );
  results.push(`internal links: ${hrefs.join(", ")}`);

  const anchorIds = await page.locator("[id]").evaluateAll((nodes) => nodes.map((n) => n.id));
  const brokenAnchors = hrefs
    .filter((href) => href.startsWith("#") && href !== "#")
    .filter((href) => !anchorIds.includes(href.slice(1)));
  results.push(`broken anchors: ${brokenAnchors.length ? brokenAnchors.join(", ") : "none"}`);
  await context.close();
}

await browser.close();

console.log(results.join("\n"));
console.log("--- errors ---");
console.log(errors.length ? errors.join("\n") : "none");
console.log(`screenshots: ${outDir}`);
