// Responsive layout at real widths: the breakpoint classes only respond in a browser.
import { chromium, type Browser } from "playwright";
import { afterAll, beforeAll, expect, test } from "vitest";
import { openPreview } from "./helpers/preview-page";
import { runCli } from "./helpers/run-cli";

let browser: Browser;
beforeAll(async () => {
  browser = await chromium.launch();
});
afterAll(async () => {
  await browser?.close();
});

const SKETCH = `Screen "Orders" subtitle="Track customer orders"
  actions
    Button "New order" icon=plus
  Grid cols=3
    Card "Revenue"
      Stat "$12,450"
    Card "Orders"
      Stat "318"
    Card "Refunds" span=3
      Stat "4"
  Row gap=sm
    Button "Export as CSV" variant=outline
    Button "Print invoices" variant=outline
    Button "Archive" variant=outline
    Button "Share" variant=outline
    Button "Delete" variant=destructive
  Table cols="Order,Customer,Email,Status,Amount,Date,Notes" rows=3
  Tabs
    Tab "All"
      "Every order"
    Tab "Open"
      "Open orders"
`;

test("--viewport phone opens at phone width and the toolbar switches to tablet and desktop: a 3-column Grid shows 1, 2 and 3 columns, and nothing overflows", async () => {
  const { page, sketch, external } = await openPreview(browser, SKETCH, { args: ["--viewport", "phone"], window: 1440 });
  const layout = () =>
    sketch.locator("html").evaluate(() => {
      const grid = document.querySelector<HTMLElement>(".grid.gap-4")!;
      const table = document.querySelector<HTMLElement>("table")!.parentElement!;
      return {
        width: innerWidth,
        columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
        pageOverflows: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        tableScrolls: table.scrollWidth > table.clientWidth,
      };
    });
  const phone = await layout();
  await page.getByRole("button", { name: "Tablet" }).click();
  const tablet = await layout();
  await page.getByRole("button", { name: "Desktop" }).click();
  const desktop = await layout();

  expect({
    phone,
    tablet: { width: tablet.width, columns: tablet.columns },
    desktop: { width: desktop.width, columns: desktop.columns },
    pressed: await page.getByRole("button", { pressed: true }).allTextContents(),
    external,
  }).toEqual({
    phone: { width: 390, columns: 1, pageOverflows: false, tableScrolls: true },
    tablet: { width: 768, columns: 2 },
    desktop: { width: 1280, columns: 3 },
    pressed: ["Desktop"],
    external: [],
  });
});

test("a reload after preview runs again with another --viewport opens at the new width, not the saved one", async () => {
  const { page, sketch, cwd } = await openPreview(browser, SKETCH, { args: ["--viewport", "phone"] });
  await runCli(["preview", "sketch.skz", "--viewport", "tablet"], cwd);
  await page.reload();
  expect({
    pressed: await page.getByRole("button", { pressed: true }).allTextContents(),
    width: await sketch.locator("html").evaluate(() => innerWidth),
  }).toEqual({ pressed: ["Tablet"], width: 768 });
});

test("a window narrower than the picked width shows the whole sketch scaled down to fit, and it still takes clicks", async () => {
  const { page, sketch } = await openPreview(browser, SKETCH, { window: 640 });
  const frame = (await page.locator("iframe").boundingBox())!;
  // A real click at the scaled spot: Playwright's own click checks miss in a scaled frame.
  const tab = (await sketch.getByRole("tab", { name: "Open" }).boundingBox())!;
  await page.mouse.click(tab.x + tab.width / 2, tab.y + tab.height / 2);
  expect({
    width: await sketch.locator("html").evaluate(() => innerWidth),
    shown: { left: frame.x, right: frame.x + frame.width },
    pageOverflows: await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth),
    selected: await sketch.getByRole("tab", { selected: true }).textContent(),
  }).toEqual({ width: 1280, shown: { left: 0, right: 640 }, pageOverflows: false, selected: "Open" });
});

const SHARED_SIDEBAR = `Sidebar
  Link "Orders" to=orders
  Link "Dashboard" to=dashboard

Screen "Orders"
  "Recent orders"

Screen "Dashboard"
  "Welcome back"
`;

test("on a phone the Sidebar hides behind the Sidebar toggle that opens it in a left Sheet, where a Link shows its Screen", async () => {
  const { page, sketch } = await openPreview(browser, SHARED_SIDEBAR, { args: ["--viewport", "phone"] });
  const shown = (role: "navigation" | "dialog" | "heading") => sketch.getByRole(role).filter({ visible: true });
  const toggle = sketch.getByRole("button", { name: "Menu" }).filter({ visible: true });

  const column = await shown("navigation").count();
  await toggle.click();
  const sheet = sketch.getByRole("dialog", { name: "Menu" }).filter({ visible: true });
  const left = await sheet.evaluate((el) => el.getBoundingClientRect().left);
  await sheet.getByRole("link", { name: "Dashboard" }).click();
  // hashchange fires after the click resolves.
  await expect.poll(() => shown("heading").first().textContent()).toBe("Dashboard");
  const after = { dialogs: await shown("dialog").count(), toggle: await toggle.count() };
  // From md: up the column shows and the Sidebar toggle does not.
  await page.getByRole("button", { name: "Tablet" }).click();
  const tablet = { navigation: await shown("navigation").count(), toggle: await toggle.count() };

  expect({ column, left, after, tablet }).toEqual({
    column: 0,
    left: 0,
    after: { dialogs: 0, toggle: 1 },
    tablet: { navigation: 1, toggle: 0 },
  });
});

test("on a phone a Link in the Sidebar Sheet closes it, also the Link of the Screen already shown", async () => {
  const { sketch } = await openPreview(browser, SHARED_SIDEBAR, { args: ["--viewport", "phone"] });
  const sheet = sketch.getByRole("dialog", { name: "Menu" }).filter({ visible: true });
  await sketch.getByRole("button", { name: "Menu" }).filter({ visible: true }).click();
  const opened = await sheet.count();
  await sheet.getByRole("link", { name: "Orders" }).click();
  expect({ opened, open: await sheet.count() }).toEqual({ opened: 1, open: 0 });
});

const TAB_BAR = `TabBar
  Link "Home" icon=house to=home
  Link "Search" icon=search to=search

Screen "Home" id=home
  List rows=40

Screen "Search" id=search
  Input "Search" type=search
`;

test("at phone width the TabBar shows at the bottom over no content, and a Link shows its Screen marked as current", async () => {
  const { sketch, external } = await openPreview(browser, TAB_BAR);
  const bar = sketch.getByRole("navigation").filter({ visible: true });
  // Scrolled to the end, the last content ends above the bar: the bar covers nothing.
  const layout = await bar.evaluate((nav) => {
    scrollTo(0, document.documentElement.scrollHeight);
    const items = document.querySelectorAll("section:not([hidden]) li");
    return {
      width: innerWidth,
      atBottom: nav.getBoundingClientRect().bottom === innerHeight,
      clear: items[items.length - 1]!.getBoundingClientRect().bottom <= nav.getBoundingClientRect().top,
    };
  });
  const before = await bar.locator('[aria-current="page"]').allTextContents();
  await bar.getByRole("link", { name: "Search" }).click();
  await expect.poll(() => sketch.getByRole("heading", { level: 1 }).filter({ visible: true }).allTextContents()).toEqual(["Search"]);
  expect({
    layout,
    before,
    after: await sketch.getByRole("navigation").filter({ visible: true }).locator('[aria-current="page"]').allTextContents(),
    external,
  }).toEqual({ layout: { width: 390, atBottom: true, clear: true }, before: ["Home"], after: ["Search"], external: [] });
});

test("with a TabBar and a Sidebar, phones show the TabBar and no Sidebar toggle, and from md: the Sidebar shows and the TabBar hides", async () => {
  const { page, sketch } = await openPreview(browser, `Sidebar\n  Link "Home" icon=house to=home\n  Link "Search" icon=search to=search\n\n${TAB_BAR}`);
  const shown = async () => ({
    navigation: await sketch.getByRole("navigation").filter({ visible: true }).evaluateAll((navs) => navs.map((nav) => nav.parentElement!.tagName)),
    toggle: await sketch.getByRole("button", { name: "Menu" }).filter({ visible: true }).count(),
  });
  const phone = await shown();
  await page.getByRole("button", { name: "Tablet" }).click();
  expect({ phone, tablet: await shown() }).toEqual({
    phone: { navigation: ["DIV"], toggle: 0 },
    tablet: { navigation: ["ASIDE"], toggle: 0 },
  });
});

test("at phone width a floating Button sits above the TabBar, at the right, and keeps its Behavior", async () => {
  const { sketch } = await openPreview(
    browser,
    `${TAB_BAR.replace('  List rows=40', '  List rows=40\n  Button "New note" icon=plus icon-only floating opens=new-note\n  Dialog "New note" id=new-note\n    Input "Title"')}`,
  );
  const fab = sketch.getByRole("button", { name: "New note" });
  const layout = await fab.evaluate((button) => {
    const bar = document.querySelector("section:not([hidden]) nav")!.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    return { aboveBar: box.bottom <= bar.top, atRight: innerWidth - box.right === 16 };
  });
  await fab.click();
  expect({ layout, opened: await sketch.getByRole("dialog", { name: "New note" }).isVisible() }).toEqual({
    layout: { aboveBar: true, atRight: true },
    opened: true,
  });
});
