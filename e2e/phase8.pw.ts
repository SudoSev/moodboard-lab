import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('palette flow works by keyboard and stays on the same origin', async ({ page, baseURL }) => {
  const outsideRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== baseURL) outsideRequests.push(request.url());
  });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Pick a feeling.');
  await page.getByRole('button', { name: 'Calm' }).click();
  await expect(page.getByText('12 palettes for Calm')).toBeVisible();
  expect(new URL(page.url()).searchParams.get('p')).toBe('calm');

  const openButton = page.getByRole('button', { name: /open .* palette/i }).first();
  await openButton.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();

  const warmth = dialog.getByRole('slider', { name: 'Cooler / warmer' });
  await warmth.focus();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByText('Warmer +0.1')).toBeVisible();
  expect(new URL(page.url()).searchParams.get('w')).toBe('0.1');

  await dialog.getByRole('button', { name: 'Copy CSS' }).click();
  await expect(dialog.locator('.copy-toast-dialog')).toHaveText(
    'CSS variables copied to clipboard.',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(openButton).toBeFocused();

  await page
    .locator('.palette-bands')
    .first()
    .click({ position: { x: 30, y: 3 } });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(openButton).toBeFocused();
  expect(outsideRequests).toEqual([]);
});

test('home page and palette dialog have no automated accessibility violations', async ({
  page,
}) => {
  // Reduced motion skips the dialog entrance, so axe never samples half-blended colors.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const home = await new AxeBuilder({ page }).analyze();
  expect(
    home.violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    })),
  ).toEqual([]);

  await page
    .getByRole('button', { name: /open .* palette/i })
    .first()
    .click();
  const paletteDialog = page.getByRole('dialog');
  await expect(paletteDialog).toBeVisible();
  await expect(paletteDialog).toHaveCSS('opacity', '1');
  const dialog = await new AxeBuilder({ page }).analyze();
  expect(
    dialog.violations.map(({ id, impact, nodes }) => ({
      id,
      impact,
      nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    })),
  ).toEqual([]);
});
