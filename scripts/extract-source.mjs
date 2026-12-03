import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import ts from 'typescript';

const sourceDirectory = process.env.SOURCE_DIR;
const outputDirectory = path.resolve('data/game');
const sourceRevision = JSON.parse(
  await fs.readFile('data/source-revision.json', 'utf8'),
);

if (!sourceDirectory) {
  throw new Error(
    'Set SOURCE_DIR to a checkout of labrute-react at the reviewed commit.',
  );
}

const expectedSourceDirectory = path.resolve(sourceDirectory);
const sourceHead = (
  await fs.readFile(path.join(expectedSourceDirectory, '.git/HEAD'), 'utf8')
).trim();

if (!sourceHead.startsWith('ref:')) {
  const head = sourceHead;
  if (head !== sourceRevision.commit) {
    throw new Error('Expected ' + sourceRevision.commit + ', found ' + head + '.');
  }
} else {
  const reference = sourceHead.slice('ref: '.length);
  const referencePath = path.join(
    expectedSourceDirectory,
    '.git',
    reference,
  );
  const head = (await fs.readFile(referencePath, 'utf8')).trim();

  if (head !== sourceRevision.commit) {
    throw new Error('Expected ' + sourceRevision.commit + ', found ' + head + '.');
  }
}

const globalBindings = new Map([
  ['true', true],
  ['false', false],
  ['null', null],
  ['undefined', null],
]);
const sourceLines = new Map();

const readText = async (relativePath) => (
  fs.readFile(path.join(expectedSourceDirectory, relativePath), 'utf8')
);

const readPrismaEnum = async (name) => {
  const schema = await readText('server/prisma/schema.prisma');
  const expression = new RegExp(
    '^enum ' + name + ' \\{\\n([\\s\\S]*?)^\\}',
    'm',
  );
  const match = schema.match(expression);

  if (!match) {
    throw new Error('Could not find Prisma enum ' + name + '.');
  }

  return match[1]
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^[A-Za-z_][\w]*$/.test(line));
};

const enumNames = [
  'WeaponName',
  'SkillName',
  'PetName',
  'BossName',
  'FightModifier',
  'InventoryItemType',
  'TournamentType',
  'EventType',
  'ClanWarType',
  'AchievementName',
];

for (const [enumName, values] of await Promise.all(
  enumNames.map(async (name) => [name, await readPrismaEnum(name)]),
)) {
  globalBindings.set(
    enumName,
    Object.fromEntries(values.map((value) => [value, value])),
  );
}

const resolvePropertyName = (name, bindings) => {
  if (ts.isIdentifier(name) || ts.isStringLiteralLike(name)) {
    return name.text;
  }

  if (ts.isNumericLiteral(name)) {
    return Number(name.text);
  }

  if (ts.isComputedPropertyName(name)) {
    return evaluate(name.expression, bindings);
  }

  throw new Error('Unsupported property name: ' + name.getText());
};

function evaluate(node, bindings) {
  if (ts.isParenthesizedExpression(node)
    || ts.isAsExpression(node)
    || ts.isTypeAssertionExpression(node)
    || ts.isNonNullExpression(node)
    || ts.isSatisfiesExpression(node)) {
    return evaluate(node.expression, bindings);
  }

  if (ts.isStringLiteralLike(node)) {
    return node.text;
  }

  if (ts.isNumericLiteral(node)) {
    return Number(node.text);
  }

  if (node.kind === ts.SyntaxKind.TrueKeyword) {
    return true;
  }

  if (node.kind === ts.SyntaxKind.FalseKeyword
    || node.kind === ts.SyntaxKind.NullKeyword) {
    return node.kind === ts.SyntaxKind.FalseKeyword ? false : null;
  }

  if (ts.isIdentifier(node)) {
    if (bindings.has(node.text)) {
      return bindings.get(node.text);
    }

    throw new Error('Unresolved literal binding ' + node.text + '.');
  }

  if (ts.isPrefixUnaryExpression(node)) {
    const operand = evaluate(node.operand, bindings);

    if (node.operator === ts.SyntaxKind.MinusToken) {
      return -operand;
    }

    if (node.operator === ts.SyntaxKind.PlusToken) {
      return +operand;
    }

    throw new Error('Unsupported unary operator ' + node.getText() + '.');
  }

  if (ts.isPropertyAccessExpression(node)) {
    const object = evaluate(node.expression, bindings);
    const property = node.name.text;

    if (object === null || typeof object !== 'object') {
      throw new Error('Unresolved property ' + node.getText() + '.');
    }

    return object[property];
  }

  if (ts.isElementAccessExpression(node)) {
    const object = evaluate(node.expression, bindings);
    const key = evaluate(node.argumentExpression, bindings);

    if (object === null || typeof object !== 'object') {
      throw new Error('Unresolved indexed value ' + node.getText() + '.');
    }

    return object[key];
  }

  if (ts.isArrayLiteralExpression(node)) {
    return node.elements.map((element) => {
      if (ts.isSpreadElement(element)) {
        return [...evaluate(element.expression, bindings)];
      }

      return evaluate(element, bindings);
    }).flat();
  }

  if (ts.isObjectLiteralExpression(node)) {
    const value = {};

    for (const member of node.properties) {
      if (ts.isPropertyAssignment(member)) {
        const key = resolvePropertyName(member.name, bindings);
        value[key] = evaluate(member.initializer, bindings);
      } else if (ts.isShorthandPropertyAssignment(member)) {
        value[member.name.text] = evaluate(member.name, bindings);
      } else if (ts.isSpreadAssignment(member)) {
        Object.assign(value, evaluate(member.expression, bindings));
      } else {
        throw new Error('Unsupported object property ' + member.getText() + '.');
      }
    }

    return value;
  }

  if (ts.isBinaryExpression(node)) {
    const left = evaluate(node.left, bindings);
    const right = evaluate(node.right, bindings);

    switch (node.operatorToken.kind) {
      case ts.SyntaxKind.PlusToken:
        return left + right;
      case ts.SyntaxKind.MinusToken:
        return left - right;
      case ts.SyntaxKind.AsteriskToken:
        return left * right;
      case ts.SyntaxKind.SlashToken:
        return left / right;
      default:
        throw new Error('Unsupported binary operator ' + node.getText() + '.');
    }
  }

  throw new Error('Unsupported literal expression ' + node.getText() + '.');
}

const parseLiteralExports = async (relativePath) => {
  const sourcePath = path.join(expectedSourceDirectory, relativePath);
  const sourceText = await fs.readFile(sourcePath, 'utf8');
  const syntaxTree = ts.createSourceFile(
    sourcePath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const bindings = new Map(globalBindings);

  for (const statement of syntaxTree.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue;
    }

    for (const declaration of statement.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name) || !declaration.initializer) {
        continue;
      }

      const name = declaration.name.text;

      try {
        const value = evaluate(declaration.initializer, bindings);
        bindings.set(name, value);
        const start = declaration.getStart(syntaxTree);
        sourceLines.set(
          relativePath + '#' + name,
          sourceText.slice(0, start).split('\n').length,
        );
      } catch {
        continue;
      }
    }
  }

  return bindings;
};

const sourceBindings = new Map();
const sourceFiles = [
  'core/src/constants.ts',
  'core/src/brute/weapons.ts',
  'core/src/brute/skills.ts',
  'core/src/brute/pets.ts',
  'core/src/brute/bosses.ts',
  'core/src/Achievements.ts',
  'core/src/Titles.ts',
];

for (const relativePath of sourceFiles) {
  const bindings = await parseLiteralExports(relativePath);

  for (const [name, value] of bindings) {
    sourceBindings.set(name, value);
    globalBindings.set(name, value);
  }
}

const locales = {};

for (const locale of ['es', 'en']) {
  locales[locale] = {
    common: JSON.parse(await readText(
      'client/src/i18n/locales/' + locale + '/common.json',
    )),
    achievement: JSON.parse(await readText(
      'client/src/i18n/locales/' + locale + '/achievement.json',
    )),
    inventory: JSON.parse(await readText(
      'client/src/i18n/locales/' + locale + '/inventory.json',
    )),
  };
}

const currentSource = {
  commit: sourceRevision.commit,
  repository: sourceRevision.repository,
};

const translatedEntity = (locale, category, id, dataKey = id) => {
  const dictionaries = locales[locale];
  const dictionary = category === 'achievement'
    ? dictionaries.achievement
    : category === 'inventory'
      ? dictionaries.inventory
      : dictionaries.common;
  const label = dictionary[dataKey];

  return {
    label: typeof label === 'string' ? label : id,
    alias: id,
  };
};

const slugify = (text) => text
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const makeSourceReference = (file, symbol) => ({
  file,
  symbol,
  line: sourceLines.get(file + '#' + symbol) ?? null,
  commit: sourceRevision.commit,
  url: sourceRevision.repository.replace('.git', '')
    + '/-/blob/' + sourceRevision.commit + '/' + file,
});

const saveJson = async (name, data) => {
  await fs.mkdir(outputDirectory, { recursive: true });
  await fs.writeFile(
    path.join(outputDirectory, name),
    JSON.stringify(data, null, 2) + '\n',
  );
};

const weapons = sourceBindings.get('weapons');
const weaponRecords = Object.entries(weapons).map(([id, weapon]) => ({
  id,
  ...weapon,
  localized: Object.fromEntries(['es', 'en'].map((locale) => {
    const translated = translatedEntity(locale, 'common', id);
    return [locale, { ...translated, slug: slugify(translated.label) }];
  })),
  source: makeSourceReference('core/src/brute/weapons.ts', 'weapons'),
}));

const skills = sourceBindings.get('skills');
const skillModifiers = sourceBindings.get('SkillModifiers');
const extraTierData = sourceBindings.get('ExtraTieredSkillData');
const skillRecords = Object.entries(skills).map(([id, skill]) => ({
  id,
  ...skill,
  modifiers: skillModifiers[id] ?? {},
  extraTierData: extraTierData?.[id] ?? null,
  localized: Object.fromEntries(['es', 'en'].map((locale) => {
    const translated = translatedEntity(locale, 'common', id);
    return [locale, {
      ...translated,
      slug: slugify(translated.label),
      description: locales[locale].common[id + '.desc'] ?? '',
      effectText: locales[locale].common[id + '.effect'] ?? '',
    }];
  })),
  source: makeSourceReference('core/src/brute/skills.ts', 'skills'),
}));

const petRecords = Object.entries(sourceBindings.get('pets')).map(
  ([id, pet]) => ({
    id,
    ...pet,
    localized: Object.fromEntries(['es', 'en'].map((locale) => {
      const translated = translatedEntity(locale, 'common', id);
      return [locale, { ...translated, slug: slugify(translated.label) }];
    })),
    source: makeSourceReference('core/src/brute/pets.ts', 'pets'),
  }),
);

const bossRecords = sourceBindings.get('bosses').map((boss) => ({
  ...boss,
  id: boss.name,
  localized: { es: { label: boss.name }, en: { label: boss.name } },
  source: makeSourceReference('core/src/brute/bosses.ts', 'bosses'),
}));

const modifierRecords = sourceBindings.get('DailyModifierOdds').map(
  ({ modifier, odds }) => ({
    id: modifier,
    odds,
    localized: Object.fromEntries(['es', 'en'].map((locale) => [
      locale,
      {
        ...translatedEntity(locale, 'common', modifier, 'modifier.' + modifier),
        description: locales[locale].common['modifier.' + modifier + '.desc'] ?? '',
      },
    ])),
    source: makeSourceReference('core/src/constants.ts', 'DailyModifierOdds'),
  }),
);

const inventoryRecords = (await readPrismaEnum('InventoryItemType')).map(
  (id) => ({
    id,
    localized: Object.fromEntries(['es', 'en'].map((locale) => [
      locale,
      translatedEntity(locale, 'inventory', id, 'item.' + id),
    ])),
    source: {
      ...currentSource,
      file: 'server/prisma/schema.prisma',
      symbol: 'InventoryItemType',
    },
  }),
);

const achievements = sourceBindings.get('AchievementData');
const titleRequirements = sourceBindings.get('TitleRequirements');
const achievementRecords = Object.entries(achievements).map(([id, value]) => ({
  id,
  ...value,
  titleRequirements: titleRequirements?.[id] ?? null,
  localized: Object.fromEntries(['es', 'en'].map((locale) => [
    locale,
    translatedEntity(locale, 'achievement', id),
  ])),
  source: makeSourceReference('core/src/Achievements.ts', 'AchievementData'),
}));

const enumRecords = {};

for (const enumName of [
  'TournamentType',
  'EventType',
  'ClanWarType',
]) {
  enumRecords[enumName] = await readPrismaEnum(enumName);
}

const catalogues = [
  ['weapons.json', weaponRecords],
  ['skills.json', skillRecords],
  ['pets.json', petRecords],
  ['bosses.json', bossRecords],
  ['modifiers.json', modifierRecords],
  ['inventory.json', inventoryRecords],
  ['achievements.json', achievementRecords],
  ['enums.json', enumRecords],
];

for (const [category, records] of [
  ['weapons', weaponRecords],
  ['skills', skillRecords],
  ['pets', petRecords],
]) {
  for (const locale of ['es', 'en']) {
    const slugs = records.map((record) => record.localized[locale].slug);
    const uniqueSlugs = new Set(slugs);

    if (uniqueSlugs.size !== slugs.length) {
      throw new Error('Duplicate ' + locale + ' slug in ' + category + '.');
    }
  }
}

for (const [fileName, records] of catalogues) {
  if (!records || records.length === 0) {
    throw new Error('Source extraction returned no records for ' + fileName + '.');
  }

  await saveJson(fileName, records);
}

const expectedCounts = new Map([
  ['weapons.json', 26],
  ['skills.json', 55],
  ['pets.json', 5],
  ['bosses.json', 3],
  ['modifiers.json', 10],
  ['inventory.json', 5],
  ['achievements.json', 118],
]);

for (const [fileName, expected] of expectedCounts) {
  const actual = catalogues.find(([name]) => name === fileName)[1].length;
  if (actual !== expected) {
    throw new Error(fileName + ': expected ' + expected + ', got ' + actual + '.');
  }
}

console.log(
  'Extracted ' + catalogues.length + ' source catalogues from '
    + sourceRevision.commit + '.',
);
