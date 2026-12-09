import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = "http://localhost:3000";
const OUT_DIR = path.resolve("qa-screenshots");

const ALL_HTML_ROUTES = [
  "/",
  "/products",
  "/about",
  "/contact",
  "/glass-facade-acp-work-nashik",
  "/wardrobe-profile-doors-nashik",
  "/slim-glass-partitions-nashik",
  "/glass-railings-nashik",
  "/shower-cubicles-nashik",
  "/pleated-mosquito-mesh-nashik",
  "/invisible-grills-nashik",
  "/products/glass-facade-acp",
  "/products/wardrobe-profile-door",
  "/products/slim-glass-partitions",
  "/products/premium-glass-railings",
  "/products/bathroom-shower-cubicles",
  "/products/pleated-mosquito-mesh",
  "/products/invisible-grills",
];

const SCREENSHOT_ROUTES = [
  { path: "/", name: "home" },
  { path: "/products", name: "products" },
  { path: "/glass-facade-acp-work-nashik", name: "product-facade" },
  { path: "/about", name: "about" },
  { path: "/contact", name: "contact" },
];

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 375, height: 812 },
];

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  const report = {
    timestamp: new Date().toISOString(),
    baseUrl: BASE_URL,
    routesAudit: [],
    viewportScreenshots: [],
    functionalTests: {},
    consoleErrors: [],
    pageErrors: [],
    failedRequests: [],
  };

  const attachListeners = (page, label) => {
    const onConsole = (msg) => {
      if (msg.type() === "error") {
        report.consoleErrors.push({ context: label, text: msg.text() });
      }
    };
    const onPageError = (err) => {
      report.pageErrors.push({ context: label, message: err.message });
    };
    const onRequestFailed = (req) => {
      report.failedRequests.push({
        context: label,
        url: req.url(),
        reason: req.failure()?.errorText || "failed",
      });
    };
    const onResponse = (res) => {
      if (res.status() >= 400 && res.url().startsWith(BASE_URL)) {
        report.failedRequests.push({
          context: label,
          url: res.url(),
          status: res.status(),
        });
      }
    };
    page.on("console", onConsole);
    page.on("pageerror", onPageError);
    page.on("requestfailed", onRequestFailed);
    page.on("response", onResponse);
    return () => {
      page.off("console", onConsole);
      page.off("pageerror", onPageError);
      page.off("requestfailed", onRequestFailed);
      page.off("response", onResponse);
    };
  };

  // 1. Audit all 18 HTML routes at 1440px and 375px
  const auditCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const auditPage = await auditCtx.newPage();

  for (const route of ALL_HTML_ROUTES) {
    const detach = attachListeners(auditPage, `1440:${route}`);
    await auditPage.setViewportSize({ width: 1440, height: 900 });
    const res = await auditPage.goto(`${BASE_URL}${route}`, {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    const status = res?.status() ?? 0;

    // Wait for images to finish decoding
    const metrics1440 = await auditPage.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      const brokenImgs = imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        imgCount: imgs.length,
        brokenImgs,
        title: document.title,
      };
    });

    await auditPage.setViewportSize({ width: 375, height: 812 });
    await auditPage.waitForTimeout(150);
    const metrics375 = await auditPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    }));

    detach();
    report.routesAudit.push({
      route,
      status,
      desktop1440: metrics1440,
      mobile375: metrics375,
    });
  }
  await auditCtx.close();

  // 2. Capture viewport screenshots across 1440, 1280, 768, 390, 375
  for (const vp of VIEWPORTS) {
    const vpDir = path.join(OUT_DIR, `${vp.width}px`);
    fs.mkdirSync(vpDir, { recursive: true });
    const ctx = await browser.newContext({ viewport: vp });
    const page = await ctx.newPage();

    for (const sr of SCREENSHOT_ROUTES) {
      const detach = attachListeners(page, `shot:${vp.width}:${sr.path}`);
      await page.goto(`${BASE_URL}${sr.path}`, {
        waitUntil: "networkidle",
        timeout: 30000,
      });
      await page.evaluate(async () => {
        window.scrollTo(0, document.body.scrollHeight);
        await new Promise((r) => setTimeout(r, 250));
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(250);
      const filePath = path.join(vpDir, `${sr.name}.png`);
      await page.screenshot({ path: filePath, fullPage: true });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      detach();
      report.viewportScreenshots.push({
        viewport: `${vp.width}x${vp.height}`,
        route: sr.path,
        file: path.relative(process.cwd(), filePath),
        overflow,
      });
    }
    await ctx.close();
  }

  // 3. Functional E2E Tests
  // 3a. Desktop Navigation, Carousel, FAQ, Modal & Escape
  const deskCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const deskPage = await deskCtx.newPage();
  const detachDesk = attachListeners(deskPage, "functional-desktop");

  await deskPage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

  // Hero Carousel
  const slide2Btn = deskPage.getByRole("tab", {
    name: "Show Premium Glass Railings",
  });
  await slide2Btn.click();
  const slide2Selected = await slide2Btn.getAttribute("aria-selected");
  const slide3Btn = deskPage.getByRole("tab", {
    name: "Show Slim Glass Partitions",
  });
  await slide3Btn.click();
  const slide3Selected = await slide3Btn.getAttribute("aria-selected");
  report.functionalTests.heroCarousel =
    slide2Selected === "true" && slide3Selected === "true";

  // FAQ Accordion
  const faq1 = deskPage.getByRole("button", {
    name: "Which services does Glazmark Fenestration offer?",
  });
  const faq2 = deskPage.getByRole("button", {
    name: "Where is Glazmark Fenestration located?",
  });
  const faq1Initial = await faq1.getAttribute("aria-expanded");
  await faq2.click();
  const faq2Opened = await faq2.getAttribute("aria-expanded");
  const faq1Closed = await faq1.getAttribute("aria-expanded");
  report.functionalTests.faqAccordion =
    faq1Initial === "true" && faq2Opened === "true" && faq1Closed === "false";

  // Enquiry Modal: open, invalid validation, Escape dismissal, valid submission
  await deskPage.getByRole("button", { name: "Get a Quote" }).click();
  const modalVisible = await deskPage
    .getByRole("dialog")
    .isVisible();
  await deskPage.locator("#quote-name").fill("   ");
  await deskPage.locator("#quote-phone").fill("123");
  await deskPage.getByRole("button", { name: "Submit Request" }).click();
  const modalValidationAlert = await deskPage
    .getByRole("dialog")
    .getByRole("alert")
    .textContent();

  await deskPage.keyboard.press("Escape");
  const modalClosedByEscape = !(await deskPage
    .getByRole("dialog")
    .isVisible());

  // Reopen and submit valid quote
  await deskPage.getByRole("button", { name: "Get a Quote" }).click();
  await deskPage.locator("#quote-name").fill("Rajesh Kulkarni");
  await deskPage.locator("#quote-phone").fill("+91 98230 11223");
  await deskPage.getByRole("button", { name: "Submit Request" }).click();
  const modalThankYou = await deskPage
    .getByRole("dialog")
    .getByRole("heading", { name: "Thank you!" })
    .isVisible();
  await deskPage.screenshot({
    path: path.join(OUT_DIR, "1440px", "modal-thank-you.png"),
  });
  await deskPage
    .getByRole("dialog")
    .getByRole("button", { name: "Close" })
    .click();

  report.functionalTests.enquiryModal = {
    opened: modalVisible,
    validationBlocked: Boolean(modalValidationAlert),
    validationText: modalValidationAlert,
    escapeClosed: modalClosedByEscape,
    thankYouShown: modalThankYou,
  };

  // Desktop Navbar navigation + Product detail link
  await deskPage.getByRole("link", { name: "Products", exact: true }).click();
  await deskPage.waitForURL("**/products");
  await deskPage
    .getByRole("link", { name: "View details" })
    .first()
    .click();
  await deskPage.waitForURL("**/glass-facade-acp-work-nashik");
  await deskPage.getByRole("link", { name: "About Us" }).click();
  await deskPage.waitForURL("**/about");
  await deskPage.getByRole("link", { name: "Contact", exact: true }).click();
  await deskPage.waitForURL("**/contact");
  report.functionalTests.desktopNavigation = true;

  // Contact form validation + valid submission
  await deskPage.locator("#contact-name").fill("  ");
  await deskPage.locator("#contact-phone").fill("1234");
  await deskPage.getByRole("button", { name: "Submit Enquiry" }).click();
  const contactValidationAlert = await deskPage
    .locator("form")
    .getByRole("alert")
    .textContent();

  await deskPage.locator("#contact-name").fill("Anil Deshmukh");
  await deskPage.locator("#contact-phone").fill("+91 89836 31496");
  await deskPage
    .locator("#contact-product")
    .selectOption("Premium Glass Railings");
  await deskPage.locator("#contact-details").fill("Balcony railing 45 rft");
  await deskPage.getByRole("button", { name: "Submit Enquiry" }).click();
  const contactThankYou = await deskPage
    .getByRole("heading", { name: "Thank you!" })
    .isVisible();
  await deskPage.getByRole("button", { name: "Close" }).click();
  const contactResetVisible = await deskPage
    .getByRole("button", { name: "Submit Enquiry" })
    .isVisible();

  report.functionalTests.contactForm = {
    validationBlocked: Boolean(contactValidationAlert),
    validationText: contactValidationAlert,
    thankYouShown: contactThankYou,
    resetOnClose: contactResetVisible,
  };

  detachDesk();
  await deskCtx.close();

  // 3b. Mobile Navigation Test (375px)
  const mobCtx = await browser.newContext({
    viewport: { width: 375, height: 812 },
  });
  const mobPage = await mobCtx.newPage();
  const detachMob = attachListeners(mobPage, "functional-mobile");
  await mobPage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

  const openMenuBtn = mobPage.getByRole("button", { name: "Open menu" });
  await openMenuBtn.click();
  const mobileNavVisible = await mobPage.locator("#mobile-navigation").isVisible();
  await mobPage.screenshot({
    path: path.join(OUT_DIR, "375px", "mobile-menu-open.png"),
  });
  await mobPage.getByRole("button", { name: "Close menu" }).click();
  const mobileNavClosed = !(await mobPage
    .locator("#mobile-navigation")
    .isVisible());

  report.functionalTests.mobileNavigation = {
    opened: mobileNavVisible,
    closed: mobileNavClosed,
  };
  detachMob();
  await mobCtx.close();

  await browser.close();

  const reportPath = path.join(OUT_DIR, "qa-report.json");
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`QA complete. Report written to ${reportPath}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
