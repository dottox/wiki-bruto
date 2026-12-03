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
import esSystems from '../content/systems/es.json';
import enSystems from '../content/systems/en.json';
import revision from '../../data/source-revision.json';

export type Locale = 'es' | 'en';
export type PageKind = 'home' | 'article' | 'system' | 'stats' | 'stat' | 'catalog' | 'entity' | 'compare' | 'sources' | 'search';
export type PageRef = { locale: Locale; path: string; kind: PageKind; id?: string; category?: string; entity?: any };

export const ui = {
  es: {
    siteName: 'Bruto Wiki', description: 'Una guía clara para entender El Bruto.', home: 'Inicio', start: 'Empezar', progression: 'Progresión', stats: 'Atributos', combat: 'Combate', weapons: 'Armas', skills: 'Habilidades', pets: 'Mascotas', modes: 'Modos', search: 'Buscar', sources: 'Fuentes', language: 'Idioma', theme: 'Tema', system: 'Sistema', light: 'Claro', dark: 'Oscuro', skip: 'Saltar al contenido', explore: 'Explorar la wiki', read: 'Leer guía', seeAll: 'Ver todo', related: 'Seguí explorando', contents: 'En esta página', source: 'Fuente del dato', reviewed: 'Revisión consultada', version: 'Versión observada', catalog: 'Catálogo', entries: 'entradas', name: 'Nombre', tier: 'Grado', stat: 'Dato', value: 'Valor', tierValues: 'Valores por grado', type: 'Tipo', types: 'Tipos', damage: 'Daño base', reach: 'Alcance', tempo: 'Tempo', accuracy: 'Precisión', dexterity: 'Destreza', evasion: 'Evasión', block: 'Bloqueo', combo: 'Combo', disarm: 'Desarme', reversal: 'Reversión', deflect: 'Desvío', criticalChance: 'Probabilidad crítica', criticalDamage: 'Daño crítico', toss: 'Peso de extracción', odds: 'Peso de obtención', hp: 'PV', strength: 'Fuerza', agility: 'Agilidad', speed: 'Velocidad', initiative: 'Iniciativa', uses: 'Usos por combate', reload: 'Puede recargarse', yes: 'Sí', no: 'No', category: 'Categoría', availability: 'Disponibilidad', listed: 'Incluido en el catálogo de la revisión consultada', effect: 'Efecto en el juego', gameDescription: 'Descripción del juego', note: 'Cómo interpretarlo', oddsNote: 'Es un peso relativo de selección, no un porcentaje de probabilidad.', tempoNote: 'Tempo menor significa menos demora entre acciones, en igualdad de condiciones.', zero: '—', baseDamage: 'Daño de la ficha antes de azar, atributos, defensa y habilidades.', flat: 'Cambio fijo', percent: 'Cambio porcentual', modifiers: 'Cambios de atributos', compare: 'Comparar armas', compareIntro: 'Poné de dos a tres armas lado a lado. Elegí el grado para cada una; la URL conserva la comparación.', choose: 'Elegí un arma', clear: 'Limpiar', add: 'Agregar arma', compareLimit: 'Podés comparar hasta tres armas.', noCompare: 'Elegí al menos dos armas para comparar.', grade: 'Grado', searches: 'Buscar en la wiki', searchPlaceholder: 'Arma, atributo o habilidad', searchHint: 'Probá «Agilidad», «Destreza» o «Shuriken».', submit: 'Buscar', searchFallback: 'Si no aparece ningún resultado, explorá los índices completos de armas, habilidades y atributos.', filter: 'Filtrar', all: 'Todos', sort: 'Ordenar por nombre', topics: 'Temas principales', quickAnswers: 'Respuestas rápidas', agilityQuestion: '¿Para qué sirve la Agilidad?', dexQuestion: '¿Qué significa Destreza?', damageQuestion: '¿Cómo aumento el daño?', homeTitle: 'Entendé tu próximo movimiento.', homeIntro: 'Buscá qué hace un atributo, cómo responde un arma y qué cambia una habilidad. Cada respuesta conecta con las reglas que la rodean.', firstFight: 'Primera jornada', fightGuide: 'Entender un combate', chooseUpgrade: 'Elegir una mejora', statsIntro: 'Los atributos y términos de combate, explicados por el lado de la acción en que intervienen.', weaponsIntro: 'Los grados, el perfil y los modificadores de las armas de esta revisión.', skillsIntro: 'Qué cambia cada habilidad, cuándo puede activarse y qué valores tiene por grado.', petsIntro: 'Atributos de mascotas, escalado y efectos sobre el dueño.', modifiersIntro: 'Efectos de los modificadores diarios y sus condiciones.', achievementsIntro: 'Condiciones, rareza y umbrales de título encontrados en el catálogo.', sourcesIntro: 'Revisión exacta, límites de la evidencia y créditos.', noSearch: 'No se encontraron resultados. Probá otro término.', results: 'Resultados', footer: 'Guía comunitaria independiente. El Bruto pertenece a EternalTwin.', official: 'Abrir El Bruto', aliases: 'También conocido como', save: 'La wiki guarda solo la preferencia de tema e idioma en este navegador.'
  },
  en: {
    siteName: 'Brute Wiki', description: 'A clear guide to understanding La Brute.', home: 'Home', start: 'Getting started', progression: 'Progression', stats: 'Stats', combat: 'Combat', weapons: 'Weapons', skills: 'Skills', pets: 'Pets', modes: 'Modes', search: 'Search', sources: 'Sources', language: 'Language', theme: 'Theme', system: 'System', light: 'Light', dark: 'Dark', skip: 'Skip to content', explore: 'Explore the wiki', read: 'Read guide', seeAll: 'See all', related: 'Keep exploring', contents: 'On this page', source: 'Data source', reviewed: 'Reviewed revision', version: 'Observed version', catalog: 'Catalogue', entries: 'entries', name: 'Name', tier: 'Tier', stat: 'Stat', value: 'Value', tierValues: 'Values by tier', type: 'Type', types: 'Types', damage: 'Base damage', reach: 'Reach', tempo: 'Tempo', accuracy: 'Accuracy', dexterity: 'Dexterity', evasion: 'Evasion', block: 'Block', combo: 'Combo', disarm: 'Disarm', reversal: 'Reversal', deflect: 'Deflection', criticalChance: 'Critical chance', criticalDamage: 'Critical damage', toss: 'Draw weight', odds: 'Unlock weight', hp: 'HP', strength: 'Strength', agility: 'Agility', speed: 'Speed', initiative: 'Initiative', uses: 'Uses per fight', reload: 'Can reload', yes: 'Yes', no: 'No', category: 'Category', availability: 'Availability', listed: 'Included in the catalogue for the reviewed revision', effect: 'Gameplay effect', gameDescription: 'In-game description', note: 'How to read this', oddsNote: 'This is a relative selection weight, not a probability percentage.', tempoNote: 'Lower tempo means less delay between actions, all else equal.', zero: '—', baseDamage: 'Weapon-card damage before randomness, stats, defence, and skills.', modifiers: 'Stat changes', flat: 'Flat change', percent: 'Percent change', compare: 'Compare weapons', compareIntro: 'Compare two or three weapons side by side. Choose a tier for each; the URL keeps your comparison.', choose: 'Choose a weapon', clear: 'Clear', add: 'Add weapon', compareLimit: 'Compare up to three weapons.', noCompare: 'Choose at least two weapons to compare.', grade: 'Tier', searches: 'Search the wiki', searchPlaceholder: 'Weapon, stat, or skill', searchHint: 'Try “Agility”, “Dexterity”, or “Shuriken”.', submit: 'Search', searchFallback: 'If no result appears, browse the complete weapon, skill, and stat indexes.', filter: 'Filter', all: 'All', sort: 'Sort by name', topics: 'Main topics', quickAnswers: 'Quick answers', agilityQuestion: 'What does Agility do?', dexQuestion: 'What does Dexterity mean?', damageQuestion: 'How do I deal more damage?', homeTitle: 'Know your next move.', homeIntro: 'Look up what a stat does, how a weapon works, and what a skill changes. Every answer links to the rules around it.', firstFight: 'First day', fightGuide: 'Understand a fight', chooseUpgrade: 'Choose an upgrade', statsIntro: 'Stats and combat terms, explained by the action they affect.', weaponsIntro: 'Tiers, profiles, and modifiers for weapons in this review.', skillsIntro: 'What each skill changes, when it can activate, and its values by tier.', petsIntro: 'Pet stats, scaling, and effects on the owner.', modifiersIntro: 'Daily modifier effects and their conditions.', achievementsIntro: 'Conditions, rarity, and title thresholds found in the catalogue.', sourcesIntro: 'Exact revision, evidence limits, and credits.', noSearch: 'No results found. Try another term.', results: 'Results', footer: 'Independent community guide. La Brute belongs to EternalTwin.', official: 'Open La Brute', aliases: 'Also known as', save: 'This wiki only saves your theme and language preference in this browser.'
  }
} as const;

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
      if (!routes.some((r) => r.locale === locale && r.path === detailPath)) add({ locale, path: detailPath, kind: 'entity', category, id: entity.id ?? entity.name, entity });
    }
  }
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
