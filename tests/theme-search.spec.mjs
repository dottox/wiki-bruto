import { test, expect } from '@playwright/test';
const base = (process.env.SITE_BASE ?? '/bruto-wiki').replace(/\/$/, '');

test('theme follows system, persists a choice, and handles blocked storage', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'light' });
  const page = await context.newPage();
  await page.goto(`${base}/es/armas/martillo/`);
  await page.getByLabel('Tema').selectOption('system');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByLabel('Tema').selectOption('light');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.goto(`${base}/en/weapons/hammer/`);
  await expect(page.getByLabel('Theme')).toHaveValue('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await context.close();
  const denied = await browser.newContext({ colorScheme: 'dark' });
  await denied.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }));
  const blocked = await denied.newPage();
  await blocked.goto(`${base}/es/armas/martillo/`);
  await expect(blocked.locator('html')).toHaveAttribute('data-theme', 'dark');
  await blocked.getByLabel('Tema').selectOption('light');
  await expect(blocked.locator('html')).toHaveAttribute('data-theme', 'light');
  await denied.close();
});

test('search handles exact, unaccented, alternate language, empty and no matches', async ({ page }) => {
  await page.goto(`${base}/es/buscar/`);
  const input = page.getByRole('searchbox');
  const results = page.locator('[data-search-results]');
  for (const query of ['Látigo', 'latigo', 'whip']) {
    await input.fill(query);
    await expect(results.getByRole('link', { name: /Látigo/ }).first()).toBeVisible({ timeout: 15000 });
    await expect(results.getByRole('link').first()).toHaveAttribute('href', new RegExp(`^${base}/es/`));
  }
  for (const query of ['pantera', 'lobo']) {
    await input.fill(query);
    await expect(results.getByRole('link', { name: /Lobo/ }).first()).toBeVisible({ timeout: 15000 });
  }
  await input.fill('xyzqv123456789');
  await expect(page.locator('[data-search-status]')).toContainText('No se encontraron resultados');
  await input.fill('');
  await expect(results.getByRole('link')).toHaveCount(0);
  await expect(page.locator('[data-search-status]')).toHaveText('');
  await page.goto(`${base}/en/search/`);
  await page.getByRole('searchbox').fill('latigo');
  await expect(page.locator('[data-search-results]').getByRole('link', { name: /Whip/ }).first()).toBeVisible({ timeout: 15000 });
});

test('search failure provides a message and catalogue links', async ({ page }) => {
  await page.route('**/pagefind/pagefind.js', route => route.abort());
  await page.goto(`${base}/es/buscar/`);
  await page.getByRole('searchbox').fill('latigo');
  await expect(page.locator('[data-search-status]')).toContainText('índice no está disponible');
  await expect(page.locator('#main-content').getByRole('link', { name: 'Armas', exact: true })).toBeVisible();
});


test('system dark colours apply when JavaScript is disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto(`${base}/es/`);
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  await expect(page.locator('.brand-mark')).toHaveCSS('color', 'rgb(33, 24, 46)');
  await context.close();
});
