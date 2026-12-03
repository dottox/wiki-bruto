# Bruto Wiki

Guía comunitaria bilingüe de El Bruto de EternalTwin. El sitio se genera como HTML estático y no necesita la API del juego para leer los catálogos. La implementación y el contenido están en curso; consultar [PLAN.md](PLAN.md) y [COBERTURA.md](COBERTURA.md) antes de considerar completa una sección.

## Desarrollo

Usar Node indicado en `.nvmrc` y npm. Desde esta carpeta:

```sh
npm ci
npm run dev
npm run check
npm run build
node scripts/validate-links.mjs
npm run preview
npx playwright install chromium
npm test
```

Por defecto el sitio se construye bajo `/bruto-wiki/`. Para probar la raíz o configurar el dominio y prefijo reales:

```sh
SITE_URL=https://usuario.github.io SITE_BASE=/bruto-wiki npm run build
SITE_BASE=/bruto-wiki node scripts/validate-links.mjs
```

Para una compilación en la raíz usar `SITE_BASE=/`. No se debe copiar `dist` como fuente: se genera desde el contenido y los datos versionados.

## Contenido y fuentes

El contrato de datos y contenido está en [data/game/SCHEMA.md](data/game/SCHEMA.md). Los textos por idioma están en `src/content/`, la interfaz en `src/i18n/ui.ts` y los datos de juego en `data/game/`. La revisión consultada figura en `data/source-revision.json`. Para actualizar catálogos, clonar el repositorio de EternalTwin por separado, revisar el SHA fijado y ejecutar:

```sh
SOURCE_DIR=/ruta/al/clon OUTPUT_DIR=/tmp/bruto-catalogos npm run source:extract
diff -ru data/game /tmp/bruto-catalogos
# Revisar diferencias y copiar únicamente los JSON extraídos que correspondan.
npm run check
npm run build
```

El extractor exige el commit fijado y un clon sin cambios versionados. Escribe en un directorio separado para revisar el diff antes de sustituir datos. Revisar los cambios numéricos y las condiciones de aplicación en el código del juego antes de publicar. [FUENTES.md](FUENTES.md) contiene el mapa de evidencia y [COBERTURA.md](COBERTURA.md) registra lo que aún falta comprobar.

El Bruto y su código son de [EternalTwin](https://gitlab.com/eternaltwin/labrute/labrute-react). Su repositorio distingue PolyForm Noncommercial 1.0.0 para código y CC BY-NC-SA 4.0 para recursos del juego. Esta guía es independiente y utiliza diseño propio; los catálogos incluyen nombres, algunas descripciones traducidas y datos extraídos de la fuente. Ver [CRÉDITOS.md](CRÉDITOS.md) para autores, origen, modificaciones y condiciones de uso.

## GitHub Pages

El workflow de `.github/workflows/pages.yml` construye y valida el sitio en cada pull request y prepara su despliegue en `main` o mediante ejecución manual. En el repositorio de GitHub, seleccionar **Settings → Pages → GitHub Actions**. El workflow deriva dominio y prefijo del repositorio; comprobarlos para dominios personalizados o un repositorio de usuario. La publicación remota y su URL aún no se han verificado.
