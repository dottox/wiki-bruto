import { test, expect } from '@playwright/test';
const base = (process.env.SITE_BASE ?? '/bruto-wiki').replace(/\/$/, '');

test('catalogue filters and grade selection keep complete HTML', async ({ page, browser }) => {
  await page.goto(`${base}/es/armas/`);
  await expect(page.locator('[data-catalog-item]:visible')).toHaveCount(26);
  await page.getByLabel('Mostrar grado').selectOption('3');
  await expect(page.locator('[data-catalog-item]').filter({ hasText: 'Martillo' })).toContainText('Daño base: 95');
  await page.getByLabel('Filtrar por tipo').selectOption('heavy');
  await expect(page.locator('[data-catalog-item]').filter({ hasText: 'Martillo' })).toBeVisible();
  await expect(page.locator('[data-catalog-item]').filter({ hasText: 'Shuriken' })).toBeHidden();
  await page.goto(`${base}/es/habilidades/`);
  await page.getByLabel('Filtrar por categoría').selectOption('booster');
  await expect(page.locator('[data-catalog-item]').filter({ hasText: 'Culturista' })).toBeHidden();
  await page.goto(`${base}/es/logros/`);
  await page.getByLabel('Filtrar por rareza').selectOption('legendary');
  await expect(page.locator('[data-catalog-item]:visible').first()).toBeVisible();
  const context = await browser.newContext({ javaScriptEnabled: false });
  const noJs = await context.newPage();
  await noJs.goto(`${base}/es/armas/`);
  await expect(noJs.locator('[data-catalog-item]:visible')).toHaveCount(26);
  await expect(noJs.locator('[data-catalog-controls]')).toBeHidden();
  await context.close();
});

test('comparison supports changing, removing and sharing selections on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(`${base}/en/weapons/compare/`);
  await page.locator('[data-weapon]').nth(0).selectOption('axe');
  await page.locator('[data-tier]').nth(0).selectOption('3');
  await page.locator('[data-weapon]').nth(1).selectOption('shuriken');
  await page.locator('[data-weapon]').nth(2).selectOption('whip');
  await expect(page).toHaveURL(/w1=axe.*t1=3.*w2=shuriken.*w3=whip/);
  await expect(page.locator('[data-head]')).toContainText('Hammer');
  await expect(page.locator('[data-body]')).toContainText('95');
  const url = page.url();
  await page.goto(url);
  await expect(page.locator('[data-weapon]').nth(2)).toHaveValue('whip');
  await page.locator('[data-weapon]').nth(2).selectOption('');
  await expect(page).not.toHaveURL(/w3=/);
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(page.locator('[data-status]')).toContainText('at least two');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});

test('keyboard focus, search announcements, contrast and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [locale, theme] of [['es','light'], ['es','dark'], ['en','light'], ['en','dark']]) {
    await page.goto(`${base}/${locale}/`);
    await page.locator('[data-theme-control]').selectOption(theme);
    const contrast = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const rgb = (x) => x.trim().match(/[\da-f]{2}/gi).map((v) => parseInt(v, 16) / 255).map((n) => n <= 0.04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4);
      const lum = (x) => { const [r,g,b] = rgb(x); return .2126*r + .7152*g + .0722*b; };
      const ratio = (a,b) => { const x=lum(a), y=lum(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
      return [['--ink','--page'], ['--ink-muted','--page'], ['--ink','--surface'], ['--ink-muted','--surface'], ['--accent-strong','--surface']].map(([a,b]) => ratio(style.getPropertyValue(a), style.getPropertyValue(b)));
    });
    for (const ratio of contrast) expect(ratio).toBeGreaterThanOrEqual(4.5);
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus-visible')).toBeVisible();
    const motion = await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior);
    expect(motion).toBe('auto');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  }
  await page.goto(`${base}/es/buscar/`);
  await page.getByRole('searchbox').fill('whip');
  await expect(page.locator('[data-search-status]')).not.toBeEmpty();
  await expect(page.locator('[data-search-status]')).toHaveAttribute('aria-live', 'polite');
});

test('mobile menu, enlarged text and full article remain usable without scripts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } });
  const page = await context.newPage();
  await page.goto(`${base}/es/atributos/agilidad/`);
  const menu = page.locator('.mobile-menu summary');
  await menu.focus();
  await expect(menu).toBeFocused();
  await expect(menu).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('navigation', { name: 'Navegación móvil' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'Agilidad' })).toBeVisible();
  await expect(page.locator('.article-section')).toHaveCount(2);
  for (const section of await page.locator('.article-section').all()) await expect(section).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await page.goto(`${base}/es/armas/martillo/`);
  const table = page.locator('.data-table-wrap').first();
  await expect(table.locator('table')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  await context.close();
});

test('enlarged text keeps the article readable at a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(`${base}/es/atributos/agilidad/`);
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
  await expect(page.getByRole('heading', { level: 1, name: 'Agilidad' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});

test('text colours meet AA across surfaces, controls and both themes', async ({ page }) => {
  for (const locale of ['es', 'en']) {
    await page.goto(`${base}/${locale}/armas/martillo/`.replace('/en/armas/martillo/', '/en/weapons/hammer/'));
    for (const theme of ['light', 'dark']) {
      await page.locator('[data-theme-control]').selectOption(theme);
      const failures = await page.evaluate(() => {
        const root = getComputedStyle(document.documentElement);
        const parse = (value) => {
          const hex = value.trim().match(/^#([a-f\d]{6})$/i);
          if (!hex) throw new Error(`Unexpected colour: ${value}`);
          return [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16) / 255);
        };
        const luminance = (colour) => {
          const [r, g, b] = parse(colour).map((n) => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
          return .2126 * r + .7152 * g + .0722 * b;
        };
        const ratio = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
        const backgrounds = ['--page', '--surface', '--surface-muted', '--surface-highlight'];
        const pairs = ['--ink', '--ink-muted', '--accent-strong'].flatMap((foreground) => backgrounds.map((background) => [foreground, background]));
        const invalid = pairs.filter(([foreground, background]) => ratio(root.getPropertyValue(foreground), root.getPropertyValue(background)) < 4.5);
        const buttonInk = root.getPropertyValue('--accent').trim() === '#6743bc' ? '#ffffff' : '#21182e';
        if (ratio(buttonInk, root.getPropertyValue('--accent')) < 4.5) invalid.push(['button', '--accent']);
        if (ratio(buttonInk, root.getPropertyValue('--accent-strong')) < 4.5) invalid.push(['button:hover', '--accent-strong']);
        return invalid;
      });
      expect(failures, `${locale}/${theme}`).toEqual([]);
      await expect(page.locator('.note').first()).toBeVisible();
      await expect(page.locator('.tag').first()).toBeVisible();
      await expect(page.locator('.data-table-wrap').first()).toBeVisible();
    }
  }
});
