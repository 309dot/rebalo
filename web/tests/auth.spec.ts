import { test, expect } from "@playwright/test";

test("portfolio page shows auth gate when signed out", async ({ page }) => {
  await page.goto("/portfolio");
  await expect(page.getByText("로그인이 필요합니다")).toBeVisible();
  await expect(page.getByRole("button", { name: "Google 로그인" })).toBeVisible();
});

