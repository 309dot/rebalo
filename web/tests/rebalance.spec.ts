import { test, expect } from "@playwright/test";

test("rebalance page shows auth gate and action plan cards", async ({ page }) => {
  await page.goto("/rebalance");
  await expect(page.getByText("로그인이 필요합니다")).toBeVisible();
  await expect(page.getByText("리밸런싱 엔진")).toBeVisible();
});

