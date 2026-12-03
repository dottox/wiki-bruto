import fs from 'node:fs';
import assert from 'node:assert/strict';
const read = (path) => JSON.parse(fs.readFileSync(path, 'utf8'));
const expected = { weapons: 26, skills: 55, pets: 5, bosses: 3, modifiers: 10, inventory: 5, achievements: 118 };
const errors = [];
for (const [category, count] of Object.entries(expected)) {
  const entries = read(`data/game/${category}.json`);
  if (entries.length !== count) errors.push(`${category}: expected ${count}, found ${entries.length}`);
  const ids = new Set();
  const slugs = { es: new Set(), en: new Set() };
  for (const entry of entries) {
    if (!entry.id || ids.has(entry.id)) errors.push(`${category}: missing or duplicate ID ${entry.id}`);
    ids.add(entry.id);
    if (!entry.source?.file || !entry.source?.commit) errors.push(`${category}/${entry.id}: missing source`);
    for (const locale of ['es', 'en']) {
      const localized = entry.localized?.[locale];
      if (!localized?.label) errors.push(`${category}/${entry.id}: missing ${locale} label`);
      if (localized?.slug) {
        if (slugs[locale].has(localized.slug)) errors.push(`${category}: duplicate ${locale} slug ${localized.slug}`);
        slugs[locale].add(localized.slug);
      }
    }
    if (category === 'weapons' || category === 'pets') {
      for (const [field, values] of Object.entries(entry)) if (Array.isArray(values) && field !== 'types' && (values.length !== 3 || values.some((x) => typeof x !== 'number'))) errors.push(`${category}/${entry.id}/${field}: invalid tiers`);
    }
  }
}
for (const section of ['articles', 'stats', 'systems']) {
  const files = section === 'systems' ? ['src/content/systems/es.json', 'src/content/systems/en.json'] : [`src/content/es/${section}.json`, `src/content/en/${section}.json`];
  const [es, en] = files.map(read);
  try { assert.deepEqual(es.map((x) => x.id).sort(), en.map((x) => x.id).sort()); } catch { errors.push(`${section}: translated IDs differ`); }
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
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; } else console.log('Content IDs, translations, sources and tier arrays validated.');
