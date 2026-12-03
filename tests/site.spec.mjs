import { test, expect } from '@playwright/test';
const base = (process.env.SITE_BASE ?? '/bruto-wiki').replace(/\/$/, '');
test('deep links preserve entity and theme across languages', async ({ page }) => {
  await page.goto(`${base}/es/armas/martillo/`);
  await expect(page.getByRole('heading', { name: 'Martillo', level: 1 })).toBeVisible();
  await page.getByLabel('Tema').selectOption('dark');
  await page.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/weapons\/hammer\//);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
test('weapon comparison retains valid URL choices', async ({ page }) => {
  await page.goto(`${base}/es/armas/comparar/?w1=axe&t1=3&w2=whip&t2=1&w3=unknown&t3=8`);
  await expect(page.locator('[data-head]')).toContainText('Martillo');
  await expect(page.locator('[data-head]')).toContainText('Látigo');
  await expect(page.locator('[data-body]')).toContainText('95');
  await page.getByRole('button', { name: 'Limpiar' }).click();
  await expect(page.locator('[data-status]')).toContainText('al menos dos');
});
test('search returns Spanish results for a translated alias', async ({ page }) => {
  await page.goto(`${base}/es/buscar/`);
  await page.getByRole('searchbox').fill('whip');
  await expect(page.locator('[data-search-results]')).toContainText('Látigo', { timeout: 15000 });
  await expect(page.locator('[data-search-results] a').filter({ hasText: 'Látigo' }).first()).toHaveAttribute('href', /\/es\/armas\/latigo\//);
});
test('content remains readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark', viewport: { width: 320, height: 700 } });
  const page = await context.newPage();
  await page.goto(`${base}/en/stats/agility/`);
  await expect(page.getByRole('heading', { name: 'Agility', level: 1 })).toBeVisible();
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  await context.close();
});
test('language switch preserves equivalent article section', async ({ page }) => {
  await page.goto(`${base}/es/atributos/agilidad/#ejemplo`);
  await page.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/stats\/agility\/#example$/);
  await expect(page.locator('#example')).toBeVisible();
});
test('catalog entries open directly and reload in both languages', async ({ page }) => {
  for (const [path, heading, language] of [
    ['/es/armas/martillo/', 'Martillo', 'es'],
    ['/en/weapons/hammer/', 'Hammer', 'en'],
  ]) {
    const response = await page.goto(`${base}${path}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
    const reload = await page.reload();
    expect(reload?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
  }
});
test('404 page links to both language home pages', async ({ page }) => {
  await page.goto(`${base}/404.html`);
  await expect(page.locator('#main-content').getByRole('link', { name: 'Español', exact: true })).toHaveAttribute('href', `${base}/es/`);
  await expect(page.locator('#main-content').getByRole('link', { name: 'English', exact: true })).toHaveAttribute('href', `${base}/en/`);
});
test('styles and favicon load from the configured prefix', async ({ page, request }) => {
  await page.goto(`${base}/es/atributos/agilidad/#ejemplo`);
  await expect(page.locator('#ejemplo')).toBeVisible();
  const assets = await page.locator('link[rel="stylesheet"], link[rel="icon"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(assets.length).toBeGreaterThanOrEqual(2);
  for (const url of assets) {
    expect(url.startsWith(`${base}/`)).toBeTruthy();
    expect((await request.get(url)).status()).toBe(200);
  }
  await expect(page.locator('body')).not.toHaveCSS('font-family', '"Times New Roman"');
});
test('weapon tier numbers match the shared data in both languages', async ({ page }) => {
  const { default: weapons } = await import('../data/game/weapons.json', { with: { type: 'json' } });
  const weapon = weapons.find((entry) => entry.id === 'axe');
  for (const path of ['/es/armas/martillo/', '/en/weapons/hammer/']) {
    await page.goto(`${base}${path}`);
    const numeric = await page.locator('table td.numeric').allTextContents();
    for (const value of weapon.damage) expect(numeric.some((cell) => cell.trim() === String(value))).toBeTruthy();
  }
});
test('sample mechanics, tiers, relationships and pinned sources work in both languages', async ({ page }) => {
  const sha = 'fec565d6800c022e4e906255cb625603c9de4e94';
  for (const sample of [
    { locale: 'es', hammer: '/es/armas/martillo/', shuriken: '/es/armas/shuriken/', skill: '/es/habilidades/culturista/', stats: [['/es/atributos/fuerza/', 'Fuerza'], ['/es/atributos/agilidad/', 'Agilidad'], ['/es/atributos/destreza/', 'Destreza']], damage: 'Daño base', skillLink: 'Ver Culturista', hammerLink: 'Ver Martillo', grades: ['Grado 1', 'Grado 2', 'Grado 3'] },
    { locale: 'en', hammer: '/en/weapons/hammer/', shuriken: '/en/weapons/shuriken/', skill: '/en/skills/bodybuilder/', stats: [['/en/stats/strength/', 'Strength'], ['/en/stats/agility/', 'Agility'], ['/en/stats/dexterity/', 'Dexterity']], damage: 'Base damage', skillLink: 'See Bodybuilder', hammerLink: 'See Hammer', grades: ['Tier 1', 'Tier 2', 'Tier 3'] },
  ]) {
    for (const [path, damage] of [[sample.hammer, ['55', '75', '95']], [sample.shuriken, ['3', '5', '7']]]) {
      expect((await page.goto(`${base}${path}`))?.status()).toBe(200);
      const table = page.locator('table').first();
      for (const grade of sample.grades) await expect(table.getByRole('columnheader', { name: grade })).toBeVisible();
      await expect(table.getByRole('row', { name: new RegExp(`^${sample.damage}`) }).locator('td')).toHaveText(damage);
      await expect(page.locator('.source-card a')).toHaveAttribute('href', new RegExp(`${sha}/core/src/brute/weapons\\.ts`));
    }
    await page.goto(`${base}${sample.hammer}`);
    await page.getByRole('link', { name: sample.skillLink }).click();
    await expect(page).toHaveURL(new RegExp(`${sample.skill}$`));
    await expect(page.locator('table').first().getByRole('columnheader')).toHaveCount(4);
    const skillValues = await page.locator('table').first().locator('td.numeric').allTextContents();
    for (const value of ['40%', '50%', '60%', '10%', '15%', '20%']) expect(skillValues.some((cell) => cell.includes(value))).toBeTruthy();
    await expect(page.locator('.source-card a')).toHaveAttribute('href', new RegExp(`${sha}/core/src/brute/skills\\.ts`));
    await page.getByRole('link', { name: sample.hammerLink }).click();
    await expect(page).toHaveURL(new RegExp(`${sample.hammer}$`));
    for (const [path, title] of sample.stats) {
      expect((await page.goto(`${base}${path}`))?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
      await expect(page.locator('.article-section').first()).toBeVisible();
      await expect(page.locator('.article-section').first().locator(`a[href*='${sha}']`)).toHaveCount(1);
    }
  }
});
test('combat guide presents damage, statuses and a complete example in both languages', async ({ page }) => {
  for (const sample of [
    { path: '/es/combate/', melee: '#ejemplo-cuerpo-a-cuerpo', ranged: '#ejemplo-lanzamiento', healing: '#danio-curacion', reload: '#usos-recarga', end: '#fin-combate', damage: '68 de daño', min: 'mínimo 1' },
    { path: '/en/combat/', melee: '#melee-example', ranged: '#throw-example', healing: '#damage-healing', reload: '#uses-reload', end: '#fight-end', damage: '68 damage', min: 'minimum of 1' },
  ]) {
    await page.goto(`${base}${sample.path}`);
    await expect(page.locator(sample.melee)).toContainText(sample.damage);
    await expect(page.locator(sample.ranged)).toContainText(sample.path.startsWith('/es') ? '5,5' : '5.5');
    await expect(page.locator(sample.healing)).toContainText(sample.min);
    for (const section of [sample.melee, sample.ranged, sample.healing, sample.reload, sample.end]) await expect(page.locator(`${section} a[href*="fec565d6800c022e4e906255cb625603c9de4e94"]`).first()).toBeVisible();
  }
});
test('all weapons expose the source tiers, reach and contextual draw in both languages', async ({ page }) => {
  const { default: weapons } = await import('../data/game/weapons.json', { with: { type: 'json' } });
  for (const locale of ['es', 'en']) for (const weapon of weapons) {
    await page.goto(`${base}/${locale === 'es' ? 'es/armas' : 'en/weapons'}/${weapon.localized[locale].slug}/`);
    const table = page.locator('table').first();
    const values = (field) => weapon[field].map((v) => new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: 2 }).format(v));
    await expect(table.getByRole('row', { name: locale === 'es' ? /^Daño base/ : /^Base damage/ }).locator('td')).toHaveText(values('damage'));
    await expect(table.getByRole('row', { name: locale === 'es' ? /^Alcance/ : /^Reach/ }).locator('td')).toHaveText([String(weapon.reach), String(weapon.reach), String(weapon.reach)]);
    await expect(page.getByText(locale === 'es' ? 'Ejemplo de extracción:' : 'Draw example:', { exact: false })).toBeVisible();
  }
});
