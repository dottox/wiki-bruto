# Contrato de datos y contenido

El comando `npm run check`, también ejecutado por `npm run build`, valida este contrato con `scripts/validate-content.mjs`. Los catálogos son arreglos de objetos con ID único, fuente fijada y nombre en español e inglés; las armas y mascotas tienen tres valores numéricos por grado. Los artículos, atributos y sistemas viven en `src/content/{es,en}/` y requieren ID, título, slug, resumen y secciones con IDs y títulos únicos. Los IDs de cada colección deben coincidir entre idiomas.

Los datos editoriales verificables usan tres arreglos JSON:

- `sources.json`: ID único, archivo, URL HTTPS y commit de referencia. El commit debe coincidir con `data/source-revision.json` y la URL debe contener el commit y archivo.
- `rules.json`: ID único, condiciones y lista no vacía de IDs de fuentes. La fórmula es opcional. Cada regla expresa únicamente lo respaldado por sus fuentes.
- `relations.json`: ID único, extremos `from` y `to` con categoría e ID existentes, y `ruleId` existente. Las categorías admitidas son los catálogos y `rules`.

Las reglas y relaciones registradas son una muestra verificada, no un inventario completo de mecánicas. Ampliarlas al desarrollar los temas y contrastarlas con la revisión fijada. Los textos de interfaz utilizados se encuentran en `src/i18n/ui.ts`. Los catálogos extraídos conservan también su referencia individual.

La muestra de referencia cubre Martillo, Shuriken y Culturista con sus grados, la relación entre arma y habilidad en ambos sentidos, y las fichas de Fuerza, Agilidad y Destreza. Las pruebas de navegador comprueban rutas, valores y enlaces a la revisión fijada en ambos idiomas; los artículos de la muestra incluyen enlaces directos a las reglas consultadas.
