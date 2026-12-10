import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = (process.env.BASE_URL ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);
const OUT_DIR = path.resolve("qa-screenshots");

const ALL_HTML_ROUTES = [
  "/",
  "/products",
  "/about",
  "/contact",
  "/glass-facade-nashik",
  "/acp-cladding-nashik",
  "/wardrobe-profile-doors-nashik",
  "/slim-glass-partitions-nashik",
  "/glass-railings-nashik",
  "/shower-cubicles-nashik",
  "/pleated-mosquito-mesh-nashik",
  "/invisible-grills-nashik",
  "/products/glass-facade",
  "/products/acp-cladding",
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
  { path: "/glass-facade-nashik", name: "product-facade" },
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
        () => document.documentElement.scrollWidth > window.innerWidth,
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

  // Hero Carousel hover pause
  await deskPage.locator("#home").hover();
  const activeSlideBeforeHoverWait = await deskPage
    .locator('#home button[aria-pressed="true"]')
    .getAttribute("aria-label");
  await deskPage.waitForTimeout(3800);
  report.functionalTests.heroCarouselPausesOnHover =
    activeSlideBeforeHoverWait ===
    (await deskPage
      .locator('#home button[aria-pressed="true"]')
      .getAttribute("aria-label"));
  await deskPage.getByRole("link", { name: "Products", exact: true }).hover();

  // Hero Carousel manual selection and resumed auto-rotation
  const slide2Btn = deskPage.getByRole("button", {
    name: "Show Premium Glass Railings",
  });
  await slide2Btn.click();
  const slide2Selected = await slide2Btn.getAttribute("aria-pressed");
  const slide3Btn = deskPage.getByRole("button", {
    name: "Show Slim Glass Partitions",
  });
  await slide3Btn.click();
  const slide3Selected = await slide3Btn.getAttribute("aria-pressed");
  report.functionalTests.heroCarousel =
    slide2Selected === "true" && slide3Selected === "true";

  const firstSlideBtn = deskPage.getByRole("button", {
    name: "Show Glass Facade & ACP Work",
  });
  const nextSlideBtn = deskPage.getByRole("button", {
    name: "Show Wardrobe Profile Door",
  });
  await firstSlideBtn.click();
  await deskPage.waitForTimeout(4500);
  report.functionalTests.heroCarouselResumesAfterPointerSelection =
    (await nextSlideBtn.getAttribute("aria-pressed")) === "true";
  await deskPage.getByRole("link", { name: "Products", exact: true }).hover();

  // FAQ Accordion
  const faq1 = deskPage.getByRole("button", {
    name: "Which services does Glazmark Fenestration offer?",
  });
  const faq2 = deskPage.getByRole("button", {
    name: "Where is Glazmark Fenestration located?",
  });
  const faq1Initial = await faq1.getAttribute("aria-expanded");
  const faq2PanelId = await faq2.getAttribute("aria-controls");
  const faq2Panel = deskPage.locator(`#${faq2PanelId}`);
  const faq2PanelInitiallyHidden = !(await faq2Panel.isVisible());
  await faq2.click();
  const faq2Opened = await faq2.getAttribute("aria-expanded");
  const faq1Closed = await faq1.getAttribute("aria-expanded");
  report.functionalTests.faqAccordion =
    faq1Initial === "true" && faq2Opened === "true" && faq1Closed === "false";
  report.functionalTests.faqPanelControls =
    Boolean(faq2PanelId) &&
    (await faq2Panel.count()) === 1 &&
    faq2PanelInitiallyHidden &&
    (await faq2Panel.isVisible());

  // Enquiry modal: validation, focus handling, dismissal, and unsent notice
  await deskPage.getByRole("button", { name: "Get a Quote" }).click();
  const modalDialog = deskPage.getByRole("dialog");
  await modalDialog.getByRole("button", { name: /Glass Facade/ }).click();
  const modalVisible = await modalDialog.isVisible();
  const modalFocusEntered = await deskPage.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return dialog?.contains(document.activeElement) ?? false;
  });
  await deskPage.keyboard.press("Shift+Tab");
  const shiftTabWrapped = await deskPage
    .getByRole("dialog")
    .getByRole("button", { name: "Submit Request" })
    .evaluate((element) => document.activeElement === element);
  await deskPage.keyboard.press("Tab");
  const tabWrapped = await deskPage
    .getByRole("dialog")
    .getByRole("button", { name: "Close consultation modal" })
    .evaluate((element) => document.activeElement === element);

  await deskPage.getByRole("dialog").getByLabel("Full Name").fill("   ");
  await deskPage.getByRole("dialog").getByLabel("Phone Number").fill("123");
  await deskPage.getByRole("button", { name: "Submit Request" }).click();
  const modalValidationAlert = await deskPage
    .getByRole("dialog")
    .getByRole("alert")
    .textContent();

  await deskPage
    .getByRole("dialog")
    .getByLabel("Project Location")
    .fill("Pune");
  await deskPage.keyboard.press("Escape");
  const modalClosedByEscape = !(await deskPage.getByRole("dialog").isVisible());
  const modalFocusRestored = await deskPage
    .getByRole("button", { name: "Get a Quote" })
    .evaluate((element) => document.activeElement === element);

  // Reopen and verify that no enquiry is falsely reported as sent.
  await deskPage.getByRole("button", { name: "Get a Quote" }).click();
  const locationReset = await deskPage
    .getByRole("dialog")
    .getByLabel("Project Location")
    .inputValue();
  const solutionReset = await deskPage
    .getByRole("dialog")
    .getByText("Step 1 of 2")
    .isVisible();
  await deskPage
    .getByRole("dialog")
    .getByRole("button", { name: /Invisible Grills/ })
    .click();
  await deskPage
    .getByRole("dialog")
    .getByLabel("Full Name")
    .fill("Rajesh Kulkarni");
  await deskPage
    .getByRole("dialog")
    .getByLabel("Phone Number")
    .fill("+91 98230 11223");
  await deskPage.getByRole("button", { name: "Submit Request" }).click();
  const modalSubmissionNotice = await deskPage
    .getByRole("dialog")
    .getByRole("status")
    .textContent();
  await deskPage.screenshot({
    path: path.join(OUT_DIR, "1440px", "modal-submission-notice.png"),
  });

  report.functionalTests.enquiryModal = {
    opened: modalVisible,
    validationBlocked: Boolean(modalValidationAlert),
    validationText: modalValidationAlert,
    focusEntered: modalFocusEntered,
    focusTrapWraps: shiftTabWrapped && tabWrapped,
    escapeClosed: modalClosedByEscape,
    focusRestored: modalFocusRestored,
    fieldsResetOnClose: locationReset === "Nashik" && solutionReset === true,
    submissionNotSent:
      modalSubmissionNotice?.includes("Your details have not been sent") ??
      false,
  };
  await deskPage
    .getByRole("dialog")
    .getByRole("button", { name: "Cancel" })
    .click();

  // Desktop Navbar navigation + Product detail link
  await deskPage.getByRole("link", { name: "Products", exact: true }).click();
  await deskPage.waitForURL("**/products");
  const productsNavCurrent =
    (await deskPage
      .getByRole("link", { name: "Products", exact: true })
      .getAttribute("aria-current")) === "page";
  await deskPage.getByRole("link", { name: "View details" }).first().click();
  await deskPage.waitForURL("**/glass-facade-nashik");
  await deskPage.getByRole("link", { name: "About Us" }).click();
  await deskPage.waitForURL("**/about");
  const aboutNavCurrent =
    (await deskPage
      .getByRole("link", { name: "About Us", exact: true })
      .getAttribute("aria-current")) === "page";
  await deskPage.getByRole("link", { name: "Contact", exact: true }).click();
  await deskPage.waitForURL("**/contact");
  const contactNavCurrent =
    (await deskPage
      .getByRole("link", { name: "Contact", exact: true })
      .getAttribute("aria-current")) === "page";
  report.functionalTests.desktopNavigation =
    productsNavCurrent && aboutNavCurrent && contactNavCurrent;

  // Contact form (same two-step form as the popup)
  await deskPage
    .locator("main")
    .getByRole("button", { name: /Premium Glass Railing/ })
    .click();
  await deskPage.locator("main").getByLabel("Full Name").fill("  ");
  await deskPage.locator("main").getByLabel("Phone Number").fill("1234");
  await deskPage
    .locator("main")
    .getByRole("button", { name: "Submit Request" })
    .click();
  const contactValidationAlert = await deskPage
    .locator("main form")
    .getByRole("alert")
    .textContent();

  await deskPage.locator("main").getByLabel("Full Name").fill("Anil Deshmukh");
  await deskPage
    .locator("main")
    .getByLabel("Phone Number")
    .fill("+91 89836 31496");
  await deskPage
    .locator("main")
    .getByRole("button", { name: "Submit Request" })
    .click();
  const contactSubmissionNotice = await deskPage
    .locator("main form")
    .getByRole("status")
    .textContent();

  report.functionalTests.contactForm = {
    validationBlocked: Boolean(contactValidationAlert),
    validationText: contactValidationAlert,
    submissionNotSent:
      contactSubmissionNotice?.includes("Your details have not been sent") ??
      false,
  };

  detachDesk();
  await deskCtx.close();

  // Reduced-motion preference should disable automatic slide changes.
  const reducedMotionCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const reducedMotionPage = await reducedMotionCtx.newPage();
  await reducedMotionPage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
  const reducedMotionSlide = reducedMotionPage.getByRole("button", {
    name: "Show Glass Facade & ACP Work",
  });
  const initialReducedMotionSlide =
    await reducedMotionSlide.getAttribute("aria-pressed");
  const indicatorTransitionDuration = await reducedMotionSlide.evaluate(
    (element) => getComputedStyle(element).transitionDuration,
  );
  const reducedMotionScrollBehavior = await reducedMotionPage.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  );
  await reducedMotionPage.waitForTimeout(3800);
  report.functionalTests.heroCarouselRespectsReducedMotion =
    initialReducedMotionSlide === "true" &&
    (await reducedMotionSlide.getAttribute("aria-pressed")) === "true";
  report.functionalTests.reducedMotionAnimationsDisabled =
    indicatorTransitionDuration.split(",").every((duration) => {
      return Number.parseFloat(duration) === 0;
    }) && reducedMotionScrollBehavior === "auto";
  await reducedMotionCtx.close();

  // 3b. Mobile Navigation Test (375px)
  const mobCtx = await browser.newContext({
    viewport: { width: 375, height: 812 },
  });
  const mobPage = await mobCtx.newPage();
  const detachMob = attachListeners(mobPage, "functional-mobile");
  await mobPage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

  const openMenuBtn = mobPage.getByRole("button", { name: "Open menu" });
  const mobileNavControlExists =
    (await mobPage.locator("#mobile-navigation").count()) === 1;
  const mobileNavInitiallyHidden = !(await mobPage
    .locator("#mobile-navigation")
    .isVisible());
  const mobileNavInitiallyCollapsed =
    (await openMenuBtn.getAttribute("aria-expanded")) === "false";
  await openMenuBtn.click();
  const mobileNavVisible = await mobPage
    .locator("#mobile-navigation")
    .isVisible();
  const mobileHomeCurrent =
    (await mobPage
      .locator("#mobile-navigation")
      .getByRole("link", { name: "Home", exact: true })
      .getAttribute("aria-current")) === "page";
  const mobileNavExpanded =
    (await mobPage
      .getByRole("button", { name: "Close menu" })
      .getAttribute("aria-expanded")) === "true";
  await mobPage.screenshot({
    path: path.join(OUT_DIR, "375px", "mobile-menu-open.png"),
  });
  await mobPage.getByRole("button", { name: "Close menu" }).click();
  const mobileNavClosed = !(await mobPage
    .locator("#mobile-navigation")
    .isVisible());

  report.functionalTests.mobileNavigation = {
    controlsExist: mobileNavControlExists,
    initiallyHidden: mobileNavInitiallyHidden,
    initiallyCollapsed: mobileNavInitiallyCollapsed,
    currentPageMarked: mobileHomeCurrent,
    opened: mobileNavVisible,
    expanded: mobileNavExpanded,
    closed: mobileNavClosed,
  };
  detachMob();
  await mobCtx.close();

  await browser.close();

  const reportPath = path.join(OUT_DIR, "qa-report.json");
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

  const routeFailures = report.routesAudit.filter((route) => {
    return (
      route.status !== 200 ||
      route.desktop1440.overflow ||
      route.desktop1440.brokenImgs.length > 0 ||
      route.mobile375.overflow
    );
  });
  const screenshotOverflows = report.viewportScreenshots.filter(
    (screenshot) => screenshot.overflow,
  );
  const functionalFailures = Object.entries(report.functionalTests).filter(
    ([, result]) => {
      if (typeof result === "boolean") return !result;
      return Object.values(result).some((value) => value === false);
    },
  );
  const failures = [
    ...(routeFailures.length ? [`${routeFailures.length} route audit(s)`] : []),
    ...(screenshotOverflows.length
      ? [`${screenshotOverflows.length} viewport overflow(s)`]
      : []),
    ...(report.consoleErrors.length
      ? [`${report.consoleErrors.length} console error(s)`]
      : []),
    ...(report.pageErrors.length
      ? [`${report.pageErrors.length} page error(s)`]
      : []),
    ...(report.failedRequests.length
      ? [`${report.failedRequests.length} failed request(s)`]
      : []),
    ...functionalFailures.map(([name]) => `functional check: ${name}`),
  ];

  if (failures.length > 0) {
    console.error(`QA failed: ${failures.join(", ")}.`);
    console.error(`Report written to ${reportPath}`);
    process.exitCode = 1;
  } else {
    console.log(`QA passed. Report written to ${reportPath}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
