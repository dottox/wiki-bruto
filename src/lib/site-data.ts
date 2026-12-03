import weapons from '../../data/game/weapons.json';
import skills from '../../data/game/skills.json';
import pets from '../../data/game/pets.json';
import bosses from '../../data/game/bosses.json';
import modifiers from '../../data/game/modifiers.json';
import inventory from '../../data/game/inventory.json';
import achievements from '../../data/game/achievements.json';
import esArticles from '../content/es/articles.json';
import enArticles from '../content/en/articles.json';
import esStats from '../content/es/stats.json';
import enStats from '../content/en/stats.json';
import esSystems from '../content/es/systems.json';
import enSystems from '../content/en/systems.json';
import revision from '../../data/source-revision.json';

export type Locale = 'es' | 'en';
export type PageKind = 'home' | 'article' | 'system' | 'stats' | 'stat' | 'catalog' | 'entity' | 'compare' | 'sources' | 'search';
export type PageRef = { locale: Locale; path: string; kind: PageKind; id?: string; category?: string; entity?: any };

export { ui } from '../i18n/ui';

export const routes: PageRef[] = [];
export const pathFor = (locale: Locale, category: string, slug?: string) => {
  const roots: Record<string, Record<Locale, string>> = {
    home: { es: 'es', en: 'en' }, articles: { es: 'es/guias', en: 'en/guides' }, stats: { es: 'es/atributos', en: 'en/stats' }, weapons: { es: 'es/armas', en: 'en/weapons' }, skills: { es: 'es/habilidades', en: 'en/skills' }, pets: { es: 'es/mascotas', en: 'en/pets' }, modifiers: { es: 'es/combate/modificadores', en: 'en/combat/modifiers' }, bosses: { es: 'es/clanes/jefes', en: 'en/clans/bosses' }, inventory: { es: 'es/inventario', en: 'en/inventory' }, achievements: { es: 'es/logros', en: 'en/achievements' },
  };
  const root = roots[category]?.[locale];
  if (!root) return `${locale}/${slug ?? category}`;
  return slug ? `${root}/${slug}` : root;
};

const articleRoutes: Record<Locale, any[]> = { es: esArticles as any[], en: enArticles as any[] };
const statRoutes: Record<Locale, any[]> = { es: esStats as any[], en: enStats as any[] };
const systemContent: Record<Locale, any[]> = { es: esSystems as any[], en: enSystems as any[] };
const systemsPaths: Record<string, Record<Locale, string>> = {
  progression: { es: 'es/progresion', en: 'en/progression' }, arena: { es: 'es/arena', en: 'en/arena' }, rankings: { es: 'es/clasificacion', en: 'en/rankings' }, tournaments: { es: 'es/torneos', en: 'en/tournaments' }, 'battle-royale': { es: 'es/eventos/battle-royale', en: 'en/events/battle-royale' }, clans: { es: 'es/clanes', en: 'en/clans' }, 'clan-wars': { es: 'es/clanes/guerras', en: 'en/clans/wars' }, economy: { es: 'es/economia', en: 'en/economy' }, inventory: { es: 'es/inventario/guia', en: 'en/inventory/guide' }, dojo: { es: 'es/dojo', en: 'en/dojo' }, achievements: { es: 'es/logros/guia', en: 'en/achievements/guide' }, titles: { es: 'es/titulos', en: 'en/titles' }, sources: { es: 'es/fuentes', en: 'en/sources' }
};

const catalogs: Record<string, any[]> = { weapons: weapons as any[], skills: skills as any[], pets: pets as any[], modifiers: modifiers as any[], bosses: bosses as any[], inventory: inventory as any[], achievements: achievements as any[] };
const catalogPaths: Record<string, Record<Locale, string>> = {
  weapons: { es: 'es/armas', en: 'en/weapons' }, skills: { es: 'es/habilidades', en: 'en/skills' }, pets: { es: 'es/mascotas', en: 'en/pets' }, modifiers: { es: 'es/combate/modificadores', en: 'en/combat/modifiers' }, bosses: { es: 'es/clanes/jefes', en: 'en/clans/bosses' }, inventory: { es: 'es/inventario', en: 'en/inventory' }, achievements: { es: 'es/logros', en: 'en/achievements' }
};

const add = (record: PageRef) => routes.push(record);
const articlePath = (locale: Locale, id: string, slug: string) => {
  if (id === 'getting-started') return locale === 'es' ? 'es/empezar' : 'en/getting-started';
  if (id === 'combat') return locale === 'es' ? 'es/combate' : 'en/combat';
  return `${locale}/${locale === 'es' ? 'guias' : 'guides'}/${slug}`;
};
for (const locale of ['es', 'en'] as const) {
  add({ locale, path: `${locale}`, kind: 'home' });
  add({ locale, path: locale === 'es' ? 'es/buscar' : 'en/search', kind: 'search' });
  add({ locale, path: locale === 'es' ? 'es/atributos' : 'en/stats', kind: 'stats' });
  add({ locale, path: locale === 'es' ? 'es/armas/comparar' : 'en/weapons/compare', kind: 'compare', category: 'weapons' });
  for (const article of articleRoutes[locale]) add({ locale, path: articlePath(locale, article.id, article.slug), kind: 'article', id: article.id, entity: article });
  for (const stat of statRoutes[locale]) add({ locale, path: pathFor(locale, 'stats', stat.slug), kind: 'stat', id: stat.id, entity: stat });
  for (const system of systemContent[locale]) add({ locale, path: systemsPaths[system.id]?.[locale] ?? `${locale}/${system.slug}`, kind: system.id === 'sources' ? 'sources' : 'system', id: system.id, entity: system });
  for (const [category, list] of Object.entries(catalogs)) {
    const root = catalogPaths[category][locale];
    if (!routes.some((r) => r.locale === locale && r.path === root)) add({ locale, path: root, kind: 'catalog', category });
    for (const entity of list) {
      const slug = entity.localized?.[locale]?.slug ?? entity.id ?? entity.name;
      const detailPath = `${root}/${slug}`;
      add({ locale, path: detailPath, kind: 'entity', category, id: entity.id ?? entity.name, entity });
    }
  }
}

const seenPaths = new Set<string>();
for (const route of routes) {
  if (seenPaths.has(route.path)) throw new Error(`Duplicate route: ${route.path}`);
  seenPaths.add(route.path);
}

export const getRoute = (locale: Locale, path: string) => routes.find((route) => route.locale === locale && route.path === path);
export const getAlternate = (route: PageRef) => {
  const locale: Locale = route.locale === 'es' ? 'en' : 'es';
  if (route.kind === 'home') return routes.find((r) => r.locale === locale && r.kind === 'home');
  if (route.kind === 'search') return routes.find((r) => r.locale === locale && r.kind === 'search');
  if (route.kind === 'compare') return routes.find((r) => r.locale === locale && r.kind === 'compare');
  if (route.kind === 'entity') return routes.find((r) => r.locale === locale && r.kind === 'entity' && r.category === route.category && r.id === route.id);
  if (route.kind === 'catalog') return routes.find((r) => r.locale === locale && r.kind === 'catalog' && r.category === route.category);
  return routes.find((r) => r.locale === locale && r.kind === route.kind && r.id === route.id);
};
export const statList = (locale: Locale) => statRoutes[locale];
export const articleList = (locale: Locale) => articleRoutes[locale];
export const systemsList = (locale: Locale) => systemContent[locale];
export const catalogList = (category: string) => catalogs[category] ?? [];
export const catalogRoot = (category: string, locale: Locale) => catalogPaths[category]?.[locale] ?? `${locale}`;
export const contentFor = (route: PageRef) => route.entity;
export const sourceRevision = revision;
export const catalogCounts = Object.fromEntries(Object.entries(catalogs).map(([key, list]) => [key, list.length]));

export const sourceForEntity = (entity: any) => entity?.source?.url ?? `${revision.repository.replace('.git', '')}/-/blob/${revision.commit}/core/src`;
export const statPaths: Record<string, string> = { strength: 'fuerza', agility: 'agilidad', speed: 'velocidad', hp: 'puntos-de-vida', dexterity: 'destreza', accuracy: 'precision', initiative: 'iniciativa', tempo: 'tempo', evasion: 'evasion', block: 'bloqueo', combo: 'combo', reach: 'alcance', armor: 'armadura', damage: 'dano' };
export const localeName = (locale: Locale) => locale === 'es' ? 'Español' : 'English';
