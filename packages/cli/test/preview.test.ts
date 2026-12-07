import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { runCli, tempDir, withFiles } from "./helpers/run-cli";

const VALID = `Screen "Orders" subtitle="Manage orders"\n  Heading "Recent orders"\n  "Nothing yet."\n`;
const PREVIEW_CSS = readFileSync(new URL("../assets/preview.css", import.meta.url), "utf8");

test("preview writes <name>.html next to the source", async () => {
  const cwd = tempDir();
  mkdirSync(join(cwd, "sketches"));
  writeFileSync(join(cwd, "sketches/orders.skz"), VALID);
  const { code, stdout } = await runCli(["preview", "sketches/orders.skz"], cwd);
  expect({ code, stdout, written: existsSync(join(cwd, "sketches/orders.html")) }).toEqual({
    code: 0,
    stdout: "wrote sketches/orders.html\n",
    written: true,
  });
});

test("preview refuses a file that fails check and prints the same errors", async () => {
  const cwd = withFiles({ "orders.skz": `Screen "Orders"\n  Headng "Totals"\n` });
  const checked = await runCli(["check", "orders.skz"], cwd);
  const previewed = await runCli(["preview", "orders.skz"], cwd);
  expect({ code: previewed.code, stderr: previewed.stderr, written: existsSync(join(cwd, "orders.html")) }).toEqual({
    code: 1,
    stderr: checked.stdout,
    written: false,
  });
});

test("the Preview inlines the precompiled CSS and references nothing outside the file", async () => {
  const cwd = withFiles({ "orders.skz": VALID });
  await runCli(["preview", "orders.skz"], cwd);
  const html = readFileSync(join(cwd, "orders.html"), "utf8");
  expect(html).toContain(`<style>${PREVIEW_CSS}</style>`);
  // about:srcdoc is the frame's own document (the base that keeps #screen links inside the frame), not a request.
  expect(html).not.toMatch(/\b(src|href)=(?!"about:srcdoc")|url\(|@import/);
});

test("the Preview inlines SVG for the Lucide icons the file uses, and only those", async () => {
  const cwd = withFiles({ "orders.skz": `Screen "Orders"\n  Button "New order" icon=plus\n  Button "Add more" icon=plus\n` });
  await runCli(["preview", "orders.skz"], cwd);
  const svgs = readFileSync(join(cwd, "orders.html"), "utf8").match(/<svg[\s\S]*?<\/svg>/g);
  // Lucide's plus: two strokes.
  expect(svgs?.map((svg) => svg.replace(/^<svg[^>]*>/, ""))).toEqual([
    '<path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    '<path d="M5 12h14"/><path d="M12 5v14"/></svg>',
  ]);
});

test("a Preview of Screens that no to= links shows them all, since nothing could reach a hidden one", async () => {
  const cwd = withFiles({ "orders.skz": `Screen "Orders"\n  "First"\n\nScreen "Invoices"\n  "Second"\n` });
  await runCli(["preview", "orders.skz"], cwd);
  expect(readFileSync(join(cwd, "orders.html"), "utf8").match(/<section[^>]*>/g)).toEqual([
    '<section data-screen="orders" class="min-h-screen p-4 md:p-6">',
    '<section data-screen="invoices" class="min-h-screen p-4 md:p-6">',
  ]);
});

test("a disabled Button with to= previews as a disabled button with no link", async () => {
  const cwd = withFiles({ "orders.skz": `Screen "Orders"\n  Button "Next page" disabled to=orders\n` });
  await runCli(["preview", "orders.skz"], cwd);
  const tag = readFileSync(join(cwd, "orders.html"), "utf8").match(/<(a|button)\b[^>]*>(?=Next page)/)?.[0];
  expect(tag).toMatch(/^<button type="button" class="[^"]*" disabled>$/);
});

test("previewing the same file twice gives byte-identical output", async () => {
  const cwd = withFiles({ "orders.skz": VALID });
  await runCli(["preview", "orders.skz"], cwd);
  const first = readFileSync(join(cwd, "orders.html"), "utf8");
  await runCli(["preview", "orders.skz"], cwd);
  expect(readFileSync(join(cwd, "orders.html"), "utf8")).toBe(first);
});

test("the Preview draws Charts in shadcn's classic chart palette, not the theme's greys", async () => {
  const cwd = withFiles({ "sales.skz": `Screen "Sales"\n  Chart "Sales" cols="Month,Sales" rows=3\n` });
  await runCli(["preview", "sales.skz"], cwd);
  const vars = readFileSync(join(cwd, "sales.html"), "utf8").match(/--chart-\d:[^;}]*/g);
  // The light values of shadcn's chart-1 to chart-5, as the CSS minifier writes them.
  expect(vars).toEqual([
    "--chart-1:oklch(64.6% .222 41.116)",
    "--chart-2:oklch(60% .118 184.704)",
    "--chart-3:oklch(39.8% .07 227.392)",
    "--chart-4:oklch(82.8% .189 84.429)",
    "--chart-5:oklch(76.9% .188 70.08)",
  ]);
});

/** The labels of the toolbar buttons marked active (aria-pressed). */
const activeWidths = (html: string) => [...html.matchAll(/<button\b[^>]*aria-pressed="true"[^>]*>([^<]*)</g)].map((m) => m[1]);

test("the Preview toolbar marks the --viewport width as active, Desktop by default", async () => {
  const cwd = withFiles({ "orders.skz": VALID });
  await runCli(["preview", "orders.skz"], cwd);
  const byDefault = activeWidths(readFileSync(join(cwd, "orders.html"), "utf8"));
  await runCli(["preview", "orders.skz", "--viewport", "phone"], cwd);
  const phone = activeWidths(readFileSync(join(cwd, "orders.html"), "utf8"));
  expect({ byDefault, phone }).toEqual({ byDefault: ["Desktop"], phone: ["Phone"] });
});

test("a file with a TabBar opens at phone width unless --viewport says otherwise", async () => {
  const cwd = withFiles({ "app.skz": `TabBar\n  Link "Home" icon=house to=home\n  Link "Search" icon=search to=home\n\nScreen "Home" id=home\n  "Hi"\n` });
  await runCli(["preview", "app.skz"], cwd);
  const byDefault = activeWidths(readFileSync(join(cwd, "app.html"), "utf8"));
  await runCli(["preview", "app.skz", "--viewport", "desktop"], cwd);
  const desktop = activeWidths(readFileSync(join(cwd, "app.html"), "utf8"));
  expect({ byDefault, desktop }).toEqual({ byDefault: ["Phone"], desktop: ["Desktop"] });
});

test("an unknown --viewport gets a nearest-match hint and writes nothing", async () => {
  const cwd = withFiles({ "orders.skz": VALID });
  const { code, stderr } = await runCli(["preview", "orders.skz", "--viewport", "phon"], cwd);
  expect({ code, stderr, written: existsSync(join(cwd, "orders.html")) }).toEqual({
    code: 2,
    stderr: 'skizo preview: unknown viewport "phon" — did you mean phone? (expected: desktop, tablet, phone)\n',
    written: false,
  });
});
