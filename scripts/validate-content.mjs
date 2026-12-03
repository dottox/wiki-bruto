import fs from 'node:fs';
import assert from 'node:assert/strict';
const read = (path) => JSON.parse(fs.readFileSync(path, 'utf8'));
const expected = { weapons: 26, skills: 55, pets: 5, bosses: 3, modifiers: 10, inventory: 5, achievements: 118 };
const errors = [];
const revision = read('data/source-revision.json');
const tier = (values, label) => { if (!Array.isArray(values) || values.length !== 3 || values.some((v) => typeof v !== 'number' || !Number.isFinite(v))) errors.push(`${label}: expected three finite numbers`); };
const weaponFields = ['tempo', 'reversal', 'evasion', 'dexterity', 'block', 'accuracy', 'disarm', 'combo', 'deflect', 'criticalChance', 'criticalDamage', 'damage', 'toss'];
const petFields = ['hpMalus', 'initiative', 'strength', 'agility', 'speed', 'hp', 'counter', 'combo', 'block', 'evasion', 'accuracy', 'disarm', 'damage'];
for (const [category, count] of Object.entries(expected)) {
  const entries = read(`data/game/${category}.json`);
  if (entries.length !== count) errors.push(`${category}: expected ${count}, found ${entries.length}`);
  const ids = new Set();
  const slugs = { es: new Set(), en: new Set() };
  for (const entry of entries) {
    if (!entry.id || ids.has(entry.id)) errors.push(`${category}: missing or duplicate ID ${entry.id}`);
    ids.add(entry.id);
    if (!entry.source?.file || entry.source?.commit !== revision.commit || (entry.source.url && !entry.source.url.includes(`/${revision.commit}/${entry.source.file}`))) errors.push(`${category}/${entry.id}: missing or unpinned source`);
    for (const locale of ['es', 'en']) {
      const localized = entry.localized?.[locale];
      if (!localized?.label) errors.push(`${category}/${entry.id}: missing ${locale} label`);
      if (localized?.slug) {
        if (slugs[locale].has(localized.slug)) errors.push(`${category}: duplicate ${locale} slug ${localized.slug}`);
        slugs[locale].add(localized.slug);
      }
    }
    if (category === 'weapons' || category === 'pets') {
      for (const field of (category === 'weapons' ? weaponFields : petFields)) tier(entry[field], `${category}/${entry.id}/${field}`);
    }
    if (category === 'skills') {
      for (const field of ['uses', 'toss', 'extraTierData']) if (entry[field] != null) tier(entry[field], `${category}/${entry.id}/${field}`);
      for (const [name, modifier] of Object.entries(entry.modifiers ?? {})) {
        for (const field of ['flat', 'percent']) if (modifier[field] != null) tier(modifier[field], `${category}/${entry.id}/modifiers/${name}/${field}`);
      }
    }
  }
}
for (const section of ['articles', 'stats', 'systems']) {
  const files = [`src/content/es/${section}.json`, `src/content/en/${section}.json`];
  const [es, en] = files.map(read);
  try { assert.deepEqual(es.map((x) => x.id).sort(), en.map((x) => x.id).sort()); } catch { errors.push(`${section}: translated IDs differ`); }
  for (const entry of es) { const translation = en.find((item) => item.id === entry.id); if (translation && entry.sections?.length !== translation.sections?.length) errors.push(`${section}/${entry.id}: translated section counts differ`); }
  for (const [index, entries] of [es, en].entries()) {
    const ids = new Set();
    for (const entry of entries) {
      if (!entry.id || ids.has(entry.id) || !entry.title || !entry.slug || !entry.summary || !entry.sections?.length) errors.push(`${files[index]}: incomplete or duplicated entry ${entry.id}`);
      ids.add(entry.id);
      const anchors = new Set();
      for (const part of entry.sections ?? []) {
        if (!part.id || anchors.has(part.id) || !part.title) errors.push(`${files[index]}/${entry.id}: invalid section ${part.id}`);
        anchors.add(part.id);
      }
    }
  }
}
// Contract for independently verified rules, source references and relations.
const sources = read('data/game/sources.json');
const rules = read('data/game/rules.json');
const relations = read('data/game/relations.json');
const idSet = (entries, name) => {
  if (!Array.isArray(entries)) { errors.push(`${name}: expected an array`); return new Set(); }
  const ids = new Set();
  for (const entry of entries) {
    if (!entry || typeof entry.id !== 'string' || !entry.id.trim() || ids.has(entry.id)) errors.push(`${name}: missing or duplicated ID`);
    else ids.add(entry.id);
  }
  return ids;
};
const sourceIds = idSet(sources, 'sources');
const ruleIds = idSet(rules, 'rules');
idSet(relations, 'relations');
for (const source of sources) {
  if (typeof source.file !== 'string' || !source.file || source.commit !== revision.commit || typeof source.url !== 'string' || !source.url.startsWith('https://') || !source.url.includes(`/${revision.commit}/${source.file}`)) errors.push(`sources/${source.id}: invalid pinned reference`);
}
for (const rule of rules) {
  if (typeof rule.conditions !== 'string' || !rule.conditions.trim() || !Array.isArray(rule.sourceIds) || !rule.sourceIds.length || rule.sourceIds.some((id) => !sourceIds.has(id)) || (rule.formula !== undefined && typeof rule.formula !== 'string')) errors.push(`rules/${rule.id}: invalid conditions or references`);
}
const relationTargets = Object.fromEntries(Object.keys(expected).map((category) => [category, new Set(read(`data/game/${category}.json`).map((entry) => entry.id))]));
relationTargets.rules = ruleIds;
for (const relation of relations) {
  for (const endpoint of [relation.from, relation.to]) if (!endpoint || !relationTargets[endpoint.category]?.has(endpoint.id)) errors.push(`relations/${relation.id}: unknown endpoint`);
  if (!ruleIds.has(relation.ruleId)) errors.push(`relations/${relation.id}: unknown rule`);
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; } else console.log('Content IDs, translations, sources and tier arrays validated.');
