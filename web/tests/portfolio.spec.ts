import { test, expect } from "@playwright/test";

test("portfolio page renders and adds position", async ({ page }) => {
  await page.goto("/portfolio");

  await expect(page.getByText("포트폴리오 & 목표 비중")).toBeVisible();
  await page.getByRole("button", { name: "+ 종목 추가" }).click();

  const inputs = page.getByPlaceholder("심볼");
  await expect(inputs).toHaveCount(2);
});

