import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
import { types, languages, tones, generate, initial } from "../src/templates";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByLabel("Message body")).toBeVisible();
});
test("all 54 options produce their matching drafts", async ({ page }) => {
  for (const type of types) {
    await page.getByRole("combobox").selectOption({ label: type });
    for (const language of [0, 1, 2] as const) {
      await page.getByLabel(languages[language]).check();
      for (const tone of [0, 1, 2] as const) {
        await page.getByLabel(tones[tone]).check();
        const expected = generate({ ...initial, type, language, tone });
        await expect(page.getByLabel("Subject")).toHaveValue(expected.subject);
        await expect(page.getByLabel("Message body")).toHaveValue(
          expected.body,
        );
      }
    }
  }
});
test("personalization, manual edits and reset", async ({ page }) => {
  for (const [field, value] of [
    ["Candidate name", "Ana"],
    ["Company name", "Devco"],
    ["Job title", "Developer"],
    ["Your name", "Taylor"],
  ]) {
    await page.getByLabel(field).fill(value);
    await expect(page.getByLabel("Message body")).toHaveValue(
      new RegExp(value),
    );
  }
  await page.getByRole("button", { name: "Additional details" }).click();
  await page.getByLabel("Include in message").fill("See you Thursday!");
  const body = page.getByLabel("Message body");
  await expect(body).toHaveValue(/Thursday/);
  await body.fill("My draft");
  page.once("dialog", (d) => d.dismiss());
  await page.getByLabel("Casual").click();
  await expect(page.getByLabel("Neutral")).toBeChecked();
  await expect(body).toHaveValue("My draft");
  page.once("dialog", (d) => d.accept());
  await page.getByText("Restore template").click();
  await expect(body).toHaveValue(/Thursday/);
  page.once("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(body).toHaveValue(generate(initial).body);
});
test("edited clipboard, download, empty state and reload", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.getByLabel("Subject").fill("Convite");
  await page.getByLabel("Message body").fill("Olá, Ana!\nAté amanhã.");
  const copy = page.getByText("Copy message");
  await copy.click();
  await expect(page.getByText("Copied!")).toBeVisible();
  const expected = "Convite\n\nOlá, Ana!\nAté amanhã.";
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    expected,
  );
  const pending = page.waitForEvent("download");
  await page.getByLabel("Download message").click();
  expect(await readFile(await (await pending).path(), "utf8")).toBe(expected);
  await page.getByLabel("Message body").fill("");
  await page.getByLabel("Subject").fill("");
  await expect(copy).toBeDisabled();
  await page.reload();
  await expect(page.getByLabel("Subject")).toHaveValue(
    generate(initial).subject,
  );
});
test("manual copy fallback", async ({ page }) => {
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.getByText("Copy message").click();
  await expect(page.getByLabel("Full message")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});
test("keyboard and accessibility", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "How it works" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByLabel("English").focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByLabel("Español")).toBeChecked();
  await expect(page.getByLabel("Message body")).toHaveAttribute("lang", "es");
  await page.getByRole("button", { name: "Additional details" }).click();
  const result = await new AxeBuilder({ page }).analyze();
  expect(
    result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
  ).toEqual([]);
});
for (const width of [320, 390, 768, 880, 1366]) {
  test("responsive with long values at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 768 });
    await page.getByLabel("Português").check();
    await page.getByLabel("Company name").fill("Internacional".repeat(15));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    for (const field of ["Subject", "Message body"]) {
      expect(
        await page
          .getByLabel(field)
          .evaluate((el) => el.scrollHeight - el.clientHeight),
      ).toBeLessThanOrEqual(2);
    }
  });
}
test("no external requests, storage or form submissions", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (req) => {
    if (
      new URL(req.url()).origin !== new URL(page.url()).origin ||
      req.method() !== "GET"
    )
      external.push(req.url());
  });
  await page.reload({ waitUntil: "networkidle" });
  await page.getByLabel("Candidate name").fill("Test name");
  await page.getByLabel("Português").check();
  await page.getByRole("combobox").selectOption({ index: 3 });
  expect(
    await page.evaluate(() => [
      localStorage.length,
      sessionStorage.length,
      document.cookie,
    ]),
  ).toEqual([0, 0, ""]);
  expect(external).toEqual([]);
});
test("placeholder protection across all languages", async ({ page }) => {
  await page.getByLabel("Candidate name").fill("   ");
  for (const language of languages) {
    await page.getByLabel(language).check();
    await expect(page.getByText("Copy message")).toBeDisabled();
    await expect(page.getByLabel("Download message")).toBeDisabled();
    await expect(page.getByText(/Replace the bracketed fields/)).toBeVisible();
  }
  await page.getByLabel("Message body").fill("Olá, Luísa!");
  await expect(page.getByText("Copy message")).toBeEnabled();
});
test("focus returns from help and template restoration", async ({ page }) => {
  const help = page.getByRole("button", { name: "How it works" });
  await help.click();
  await page.keyboard.press("Escape");
  await expect(help).toBeFocused();
  const body = page.getByLabel("Message body");
  await body.fill("Custom");
  await page.keyboard.press("Tab");
  page.once("dialog", (d) => d.accept());
  await page.keyboard.press("Enter");
  await expect(body).toBeFocused();
});
test("production headers permit local assets and exports", async ({ page }) => {
  const config = JSON.parse(await readFile("vercel.json", "utf8"));
  const headers = Object.fromEntries(
    config.headers[0].headers.map(
      ({ key, value }: { key: string; value: string }) => [key, value],
    ),
  );
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  await page.route("**/*", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), ...headers },
    });
  });
  await page.reload({ waitUntil: "networkidle" });
  await page.getByLabel("Job title").fill("<b>Engineer</b>");
  await expect(page.getByLabel("Subject")).toHaveValue(/<b>Engineer/);
  const download = page.waitForEvent("download");
  await page.getByLabel("Download message").click();
  expect(await (await download).failure()).toBeNull();
  expect(errors).toEqual([]);
});
