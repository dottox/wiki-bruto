import { test, expect } from '@playwright/test';
const base = (process.env.SITE_BASE ?? '/bruto-wiki').replace(/\/$/, '');

test('mobile navigation and catalog work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } });
  const page = await context.newPage();
  await page.goto(`${base}/es/`);
  await page.getByText('Menú', { exact: true }).click();
  await page.getByRole('navigation', { name: 'Navegación móvil' }).getByRole('link', { name: 'Armas', exact: true }).click();
  await page.locator('[data-catalog-item]').filter({ hasText: 'Martillo' }).first().click();
  await expect(page.getByRole('heading', { name: 'Martillo', level: 1 })).toBeVisible();
  await context.close();
});

test('saved language is highlighted without overriding deep links', async ({ page }) => {
  await page.goto(`${base}/en/stats/agility/`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goto(`${base}/`);
  await expect(page.locator('[data-language-choice="en"]')).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('[data-language-choice="es"]')).toBeVisible();
  await page.goto(`${base}/es/atributos/agilidad/`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { name: 'Agilidad', level: 1 })).toBeVisible();
});
test('articles link the first glossary and catalog mention without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${base}/es/arena/`);
  await expect(page.locator('.article-body a[href$="/es/habilidades/vendaje/"]').first()).toHaveText('Vendaje');
  await page.goto(`${base}/es/atributos/fuerza/`);
  await expect(page.locator('.article-body a[href$="/es/atributos/precision/"]').first()).toHaveText('precisión');
  await expect(page.locator('.article-body a[href$="/es/armas/shuriken/"]').first()).toHaveText('Shuriken');
  await page.goto(`${base}/en/stats/strength/`);
  await expect(page.locator('.article-body a[href$="/en/weapons/shuriken/"]').first()).toHaveText('Shuriken');
  await context.close();
});

test('all generated language pages have localized metadata and reciprocal alternates', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  for (const locale of ['es', 'en']) {
    const root = path.resolve('dist', locale);
    const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((item) => item.isDirectory() ? walk(path.join(dir, item.name)) : item.name.endsWith('.html') ? [path.join(dir, item.name)] : []);
    for (const file of walk(root)) {
      const html = fs.readFileSync(file, 'utf8');
      expect(html, file).toMatch(new RegExp(`<html lang="${locale}"`));
      expect(html, file).toMatch(/<title>[^<]+<\/title>/);
      expect(html, file).toMatch(/<meta name="description" content="[^"]+"/);
      for (const language of ['es', 'en']) expect(html, file).toMatch(new RegExp(`<link rel="alternate" hreflang="${language}" href="[^"]+"`));
      expect(html, file).not.toMatch(/<html lang="(?:es|en)"[^>]*>[\s\S]*?<h1>\s*undefined\s*<\/h1>/);
    }
  }
});

test('boss base pets and title thresholds follow each language', async ({ page }) => {
  await page.goto(`${base}/es/clanes/jefes/GoldClaw/`);
  await expect(page.getByText('Mascota base').locator('..')).toContainText('Oso');
  await page.goto(`${base}/en/clans/bosses/GoldClaw/`);
  await expect(page.getByText('Base pet').locator('..')).toContainText('Bear');
  await page.goto(`${base}/es/logros/hpHealed/`);
  await expect(page.getByText('Umbrales de títulos').locator('..')).toContainText('10.000');
  await page.goto(`${base}/en/achievements/hpHealed/`);
  await expect(page.getByText('Title thresholds').locator('..')).toContainText('10,000');
});
