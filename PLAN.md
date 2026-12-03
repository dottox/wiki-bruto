# Plan de implementación de la wiki de El Bruto

Crear una guía de consulta sobre El Bruto de EternalTwin. Alguien que acaba de empezar debe poder entender qué hacer en su primera sesión. Alguien que ya juega debe poder buscar un término, interpretar un combate y decidir entre las opciones reales de su próxima subida de nivel. La wiki se publicará como sitio estático en GitHub Pages, con contenido completo en español e inglés y temas claro y oscuro.

## Cómo retomar el trabajo

1. Leer este archivo, el [mapa de fuentes y reglas verificadas](FUENTES.md) y el [inventario de cobertura](COBERTURA.md).
2. Retomar la primera casilla abierta cuyos requisitos estén listos. Cada tarea tiene un resultado comprobable. Marcarla después de guardar el resultado y realizar la comprobación.
3. Al cerrar cada sesión, actualizar la bitácora de abajo con la tarea, los archivos o commit, la comprobación realizada y la próxima acción concreta. Si una regla está en duda, registrar las dos evidencias y qué falta resolver. Continuar con las tareas independientes.
4. Cerrar cada fase con un commit descriptivo cuando exista el repositorio de la wiki. Revisar sus casillas y las del inventario antes de liberar una versión.

**Estado inicial.** Plan, fuentes e inventario preparados. La revisión investigada es el commit `fec565d6800c022e4e906255cb625603c9de4e94` de `main`, del 1 de diciembre de 2026. La aplicación lo verificó en la tarea 0.2. [Commit de EternalTwin](https://gitlab.com/eternaltwin/labrute/labrute-react/-/commit/fec565d6800c022e4e906255cb625603c9de4e94)

| Fecha | Tarea | Archivos o commit | Comprobación | Próxima acción |
| --- | --- | --- | --- | --- |
| 2026-12-02 | Preparación del plan | `PLAN.md`, `FUENTES.md`, `COBERTURA.md` | Evidencia e inventario anclados al código de EternalTwin | 0.1, registrar la revisión de referencia |
| 2026-12-02 | 0.1–0.2 | `data/source-revision.json` | HEAD de `main`, changelog y versión observada en el bundle público coinciden en `2.101.6`; SHA de producción no expuesto | 0.3, validar ruta y ámbito de catálogos |
| 2026-12-02 | Implementación en curso | `src/`, `data/game/`, `scripts/`, workflow de Pages | Astro genera 528 páginas; validación inicial de catálogos y enlaces | Completar comprobaciones de navegador, revisión de reglas y cobertura antes de marcar fases |
| 2026-12-03 | Estado de checklist y controles parciales | `PLAN.md`, `src/`, `tests/`, workflow | Build con 528 HTML y 4 pruebas Playwright aprobadas | 0.3: clasificar disponibilidad y resolver discrepancias; continuar 1.2 y 1.6 con fuentes y relaciones |
| 2026-12-03 | 0.3 y 3.7 parciales: inventario | `EntityDetail.astro`, `src/content/systems/` | Código de inventario, favoritos y desafío de jefe revisado; build y 4 pruebas pasan | Completar clasificación de otros sistemas; rastrear uso posterior del ticket y condiciones de obtención de cada objeto |
| 2026-12-03 | 3.6 parcial: jefes | `src/components/EntityDetail.astro` | Requisitos, daño acumulado y reparto contrastados con `Clans.ts` y `generateFight.ts`; build y 4 pruebas pasan | Revisar comportamiento de cada jefe, guerras y condiciones restantes |
| 2026-12-03 | 5.2: preparar deploy | `.github/workflows/pages.yml` | Workflow revisado: artefacto `dist`, acciones de Pages, permisos mínimos, entorno y concurrencia; despliegue remoto pendiente | 4.3: metadatos y sitemap; 5.3: configurar Pages cuando exista repositorio remoto |
| 2026-12-03 | 4.3: metadatos | `src/pages/sitemap.xml.ts`, `src/layouts/SiteLayout.astro` | Sitemap con 525 rutas sin 404; canónicas, descripción y hreflang recíprocos revisados en Martillo/Hammer y raíz | 4.4: medir tamaño y lectura; verificar dominio real al publicar |
| 2026-12-03 | 0.3 parcial: disponibilidad | `DISPONIBILIDAD.md` | Modos CUSTOM y cinco objetos contrastados con cliente y servidor; ticket sin uso confirmado | Clasificar entradas restantes de `COBERTURA.md` con evidencia y reflejar su estado en fichas |
| 2026-12-03 | 0.3 parcial: catálogos | `DISPONIBILIDAD.md` | Armas, habilidades, mascotas, jefes y modificadores contrastados con tablas y selección; CUSTOM y ticket siguen pendientes | Comprobar individualmente logros y recorridos de COBERTURA; reflejar estados en fichas |
| 2026-12-03 | 0.3 cerrado: alcance y disponibilidad | `DISPONIBILIDAD.md`, `COBERTURA.md` | Conjuntos de IDs reconciliados con esquema y datos locales; clasificación y excepciones registradas | 0.4: revisar derechos y créditos; verificar estados pendientes al completar fichas |
| 2026-12-03 | 0.4 créditos | `CRÉDITOS.md`, `README.md`, páginas de fuentes | Material extraído, atribución, condiciones y limitación de traducciones registradas | Continuar checklist; aclarar licencia de traducciones con sus titulares si se requieren permisos adicionales |
| 2026-12-03 | 1.2 separación y contrato | `data/game/SCHEMA.md`, `src/content/`, `src/i18n/`, `scripts/validate-content.mjs` | Contenido por idioma, interfaz separada y validación de fuentes, reglas y relaciones | 1.3: completar rutas y accesos directos; ampliar reglas verificadas en fase 3 |
| 2026-12-03 | 1.3 páginas y rutas | `src/lib/site-data.ts`, `src/pages/`, `tests/site.spec.mjs` | 528 páginas generadas; acceso y recarga de Martillo/Hammer y enlaces de 404 comprobados; 7 pruebas aprobadas | 1.4: verificar ambos prefijos y recursos |
| 2026-12-03 | 1.4 prefijos | `astro.config.mjs`, `tests/site.spec.mjs` | Build y 8 pruebas aprobados en raíz y `/bruto-wiki/`, incluidos CSS, favicon, búsqueda y anclas | Continuar checklist; configurar dominio real al publicar |
| 2026-12-03 | 1.6 validación | `scripts/validate-content.mjs`, `scripts/validate-links.mjs`, `tests/site.spec.mjs` | Build y 9 pruebas aprobados; daño temporal 96 comprobado en ambos idiomas y datos restaurados | 1.7: reforzar extracción y detección de expresiones omitidas |
| 2026-12-03 | 1.7 extracción | `scripts/extract-source.mjs`, `README.md` | Dos extracciones idénticas y sin diferencias en catálogos existentes; expresión desconocida y omisión rechazadas | 1.8: auditar muestra de fichas y relaciones |
| 2026-12-03 | 1.8 muestra completa | `src/content/{es,en}/stats.json`, `tests/site.spec.mjs` | Martillo, Shuriken, atributos y Culturista comprobados en ambos idiomas; 10 pruebas pasan | Continuar fase 2 y contenido de fase 3 |
| 2026-12-03 | Fase 2 en paralelo | `src/`, `tests/` | Build y 21 pruebas pasan; 2.3–2.5 completos, 2.1–2.2 y 2.6 con auditorías pendientes | Revisar enlaces y traducciones restantes; auditar contraste de todos los componentes |
| 2026-12-03 | 2.1, 2.2 y 2.6 | `src/`, `tests/` | 25 pruebas aprobadas, metadatos de páginas generadas revisados y contraste de superficies corregido | Fase 3: revisar significado y relaciones de cada ficha al completarla |
| 2026-12-03 | 3.1 primeros pasos y progresión | `src/content/{es,en}/articles.json`, `src/content/{es,en}/systems.json` | Opciones, requisitos, efectos de reinicios y fuentes contrastados; build y 25 pruebas pasan | 3.2: atributos y combate; completar detalles adicionales de COBERTURA por separado |
| 2026-12-03 | 3.2, 3.6–3.8 parciales | `src/content/{es,en}/`, `src/components/EntityDetail.astro` | Ejemplos de extracción y daño, sacrificio, correcciones de reinicio/ticket y relaciones bidireccionales por tipo; build y 25 pruebas pasan | Completar estados, armas, habilidades, modos, clanes, logros y consejos individuales antes de cerrar 3.2–3.8 |
| 2026-12-03 | 3.2–3.8 continuación | `src/content/{es,en}/articles.json`, `src/components/EntityDetail.astro`, `data/game/achievements.json` | Orden de defensas y combos ampliado; consejo condicionado en armas y descripciones oficiales de logros incorporadas | Validar individualmente disparadores de logros y completar habilidades, modos y clanes |
| 2026-12-03 | 3.5–3.7 parciales | `src/content/{es,en}/systems.json` | Battle Royale, hitos de dojo, creación de clanes, guerras oficiales e inscripción diaria contrastados con servidor | Completar reglas de torneo global, guerras, efectos de habilidades y disparadores de logros antes de cerrar puntos |
| 2026-12-03 | 3.2 atributos y combate | `src/content/{es,en}/articles.json`, `tests/site.spec.mjs` | Ejemplos completos de ataque y lanzamiento, defensas, daño, curación, recarga y final; build y 26 pruebas pasan | Continuar 3.3 y revisar excepciones por ficha durante 3.4 |
| 2026-12-03 | 3.3 armas y consejos | `src/components/EntityDetail.astro`, `src/content/{es,en}/articles.json`, `tests/site.spec.mjs` | 26 fichas por idioma verificadas; alcance y extracción corregidos; 27 pruebas pasan | 3.4: completar habilidades, mascotas y excepciones |

## Estado detallado de la implementación — 2026-12-03

Las casillas principales solo se marcan cuando se cumplen todos sus requisitos. Este desglose registra trabajo parcial y próximos pasos concretos; no sustituye la auditoría de [COBERTURA.md](COBERTURA.md).

- [x] 0.1–0.2: revisión, versión y límite de verificación del despliegue registrados en `data/source-revision.json`.
- [x] 0.3: inventario y esquema reconciliados; estados y evidencia en [DISPONIBILIDAD.md](DISPONIBILIDAD.md), incluidos los casos pendientes.
- [x] 0.4: materiales, autores, origen, licencias y modificaciones documentados en [CRÉDITOS.md](CRÉDITOS.md); la licencia específica de las traducciones JSON queda indicada como no aclarada por el origen.
- [x] 1.1 y 1.5: proyecto Astro estático, Git, Node fijado, lockfile y comandos documentados; `npm run build` y `npm test` ejecutados.
- [x] 1.2: datos, textos e interfaz separados; contrato y validación de catálogos, contenido, reglas, referencias y relaciones en `data/game/SCHEMA.md`. La ampliación y auditoría de contenido continúan en 1.6 y fase 3.
- [x] 1.3: portadas, índices, artículos, fichas y 404 generados; acceso directo y recarga de una ficha en ambos idiomas y enlaces de 404 comprobados.
- [x] 1.4: compilaciones y ocho pruebas en `/` y `/bruto-wiki/`; rutas, estilos, favicon, búsqueda y anclas comprobados. El dominio final depende del repositorio real.
- [x] 1.6: validación de IDs, rutas, anclas, traducciones, fuentes, relaciones, grados y enlaces; cambio numérico temporal comprobado en ambos idiomas.
- [x] 1.7: extracción determinista en directorio separado, con comprobación de expresiones, IDs y revisión de diff.
- [x] 1.8: muestra revisada en ambos idiomas; grados, relaciones de ida y vuelta y enlaces a la revisión comprobados en navegador.
- [x] 2.1–2.2: navegación móvil, enlaces de primera mención, metadatos y alternancia comprobados; la revisión editorial del significado de cada ficha continúa en fase 3.
- [x] 2.3: temas y seguimiento del sistema comprobados, incluso con almacenamiento bloqueado y sin JavaScript.
- [x] 2.4: búsquedas exactas, sin tilde, alias, consultas vacías, sin resultados y error comprobadas.
- [x] 2.5: filtros y grado visibles en armas, comparación con URL y controles móviles comprobados.
- [x] 2.6: controles de teclado, lectura, ampliación, movimiento y contraste de las combinaciones de colores declaradas comprobados; continuar la revisión de accesibilidad al incorporar nuevos componentes.
- [x] 3.1: primeros pasos y progresión ampliados en ambos idiomas con opciones, Destino, rango, ascensión, reinicios y fuentes.
- [x] 3.2: guía y ejemplos de combate ampliados y contrastados en ambos idiomas.
- [x] 3.3: 26 armas y manos descubiertas, seis ejemplos de tipos, extracción, consejos y comparación comprobados en ambos idiomas.
- [ ] 3.4–3.9: faltan condiciones, excepciones, referencias y relaciones por entrada según COBERTURA.md.
- [ ] 4.1–4.4: cuatro pruebas Playwright pasan; se validaron enlaces de 528 HTML y se generó índice de dos idiomas. Faltan la mayoría de casos de aceptación, auditoría de datos, medición de peso y contraste; sitemap y metadatos generados y revisados en una muestra bilingüe.
- [ ] 5.1: CI incluye build y Playwright; faltan medición y comprobación en GitHub.
- [x] 5.2: workflow de deploy, artefacto, permisos y entorno configurados; la ejecución remota se verifica en 5.3–5.4.
- [ ] 5.3–5.5: no hay URL ni despliegue remoto verificados. El README documenta instalación y publicación; completar la entrega tras revisar el resultado real.
- [ ] 6.1–6.3: tareas de mantenimiento para la próxima revisión del juego; todavía no corresponden a una actualización realizada.

## Alcance de la primera publicación

La wiki cubre creación y manejo del bruto, celda, arena, progresión, Destino, reinicios, ascensión, atributos y combate, armas, habilidades, mascotas, modificadores, torneos, eventos, clasificación, clanes, guerras, jefes, economía, inventario, dojo, logros y títulos. También explica funciones de consulta que el jugador usa para orientarse, como historial, repeticiones y estadísticas. Las páginas de versión y fuentes ayudan a distinguir las reglas verificadas de cambios posteriores.

El código del juego sirve como evidencia editorial. La aplicación de la wiki se dedica a lectura, búsqueda, navegación y comparación de fichas. El navegador recibe todos los datos desde el artefacto estático y el build usa datos versionados en la wiki. Así se puede leer y publicar aunque el servicio del juego esté caído. Se publica con identidad visual y explicaciones propias. Las mecánicas históricas, los sistemas exclusivos de un modo y las funciones sin acceso confirmado llevan su estado y contexto en la misma página. Los temas de autenticación, administración, moderación interna e infraestructura del juego quedan fuera del contenido para jugadores.

## Rutas y navegación

Las rutas de la tabla son relativas al prefijo de publicación. La raíz del proyecto ofrece enlaces directos a ambos idiomas, con español como entrada principal. Cada idioma tiene una portada propia. `{slug}` se traduce y se mantiene estable una vez publicado. Un ID interno empareja la misma ficha en ambos idiomas.

| Contenido | Español | English |
| --- | --- | --- |
| Portada | `/es/` | `/en/` |
| Primeros pasos | `/es/empezar/` | `/en/getting-started/` |
| Progresión y Destino | `/es/progresion/` | `/en/progression/` |
| Atributos y términos | `/es/atributos/[{slug}/]` | `/en/stats/[{slug}/]` |
| Combate y modificadores | `/es/combate/`, `/es/combate/modificadores/[{slug}/]` | `/en/combat/`, `/en/combat/modifiers/[{slug}/]` |
| Armas | `/es/armas/[{slug}/]` | `/en/weapons/[{slug}/]` |
| Comparador de armas | `/es/armas/comparar/` | `/en/weapons/compare/` |
| Habilidades | `/es/habilidades/[{slug}/]` | `/en/skills/[{slug}/]` |
| Mascotas | `/es/mascotas/[{slug}/]` | `/en/pets/[{slug}/]` |
| Arena y repeticiones | `/es/arena/` | `/en/arena/` |
| Torneos y clasificación | `/es/torneos/[{slug}/]`, `/es/clasificacion/` | `/en/tournaments/[{slug}/]`, `/en/rankings/` |
| Eventos | `/es/eventos/[{slug}/]` | `/en/events/[{slug}/]` |
| Clanes, guerras y jefes | `/es/clanes/`, `/es/clanes/guerras/`, `/es/clanes/jefes/[{slug}/]` | `/en/clans/`, `/en/clans/wars/`, `/en/clans/bosses/[{slug}/]` |
| Oro e inventario | `/es/economia/`, `/es/inventario/` | `/en/economy/`, `/en/inventory/` |
| Dojo, logros y títulos | `/es/dojo/`, `/es/logros/`, `/es/titulos/` | `/en/dojo/`, `/en/achievements/`, `/en/titles/` |
| Decisiones de subida de nivel | `/es/guias/elegir-mejoras/` | `/en/guides/choosing-upgrades/` |
| Búsqueda y fuentes | `/es/buscar/`, `/es/fuentes/` | `/en/search/`, `/en/sources/` |

`[{slug}/]` indica dos rutas, el índice y las fichas. Los logros, títulos, tipos de arma y objetos de inventario pueden vivir en listas con anclas estables por entrada. Los estados de combate y conceptos que conviene enseñar juntos pueden compartir un artículo con anclas. Registrar cada ID en el índice de rutas aunque su destino sea un ancla. Reservar segmentos fijos como `comparar` y `jefes` para su función.

- Portada con buscador, acceso a primeros pasos y enlaces a las consultas principales. En la cabecera, agrupar el resto en combate, progresión y modos. Dar acceso directo a idioma y tema en escritorio y móvil.
- Páginas de lectura con encabezado, una respuesta breve, índice local cuando haga falta, fuentes al pie y enlaces a las mecánicas relacionadas. Las tablas incluyen unidades y nombres de columnas. Los detalles de fórmulas y excepciones van después de la explicación.
- Consultas que deben resolverse desde la portada o el buscador sin explorar menús completos. Qué hace la Agilidad, qué significa Destreza, cuándo conviene priorizar Fuerza o Agilidad con Shuriken, cómo Culturista afecta a Martillo, cómo conseguir un ticket de jefe y qué pasa al subir de rango.

## Reglas editoriales y plantillas

Cada ficha debe responder, en este orden, qué hace el elemento, cuándo importa, cómo se consigue o activa cuando corresponda, qué mejora con los grados y con qué se combina o qué lo contrarresta. Poner primero una explicación que se pueda leer sin conocer nombres internos. Para cada dato numérico, expresar su unidad, condiciones, modo y base de comparación. Un porcentaje adicional a una tirada se expresa como puntos porcentuales cuando corresponde. La probabilidad final depende del resto de la fórmula.

| Tipo de ficha | Campos de lectura obligatorios |
| --- | --- |
| Atributo o término | Definición, qué lo modifica, qué afecta, cómo se calcula o aplica, ejemplo concreto, excepciones y enlaces a armas, habilidades o mascotas pertinentes. |
| Arma | Tipos, alcance, estadísticas de grados 1–3, daño base y sus ramas, cadencia, extracción, efectos sobre defensa, cuándo priorizar cada atributo relevante, habilidades compatibles, contramedidas y obtención. Incluir las manos descubiertas como referencia. |
| Habilidad | Categoría, condición, objetivo, usos y recarga si aplican, efecto y progresión por grado, excepciones, sinergias o contramedidas y obtención. |
| Mascota o jefe | Papel, obtención o encuentro, estadísticas y escalado por grado cuando exista, turnos o condiciones especiales, relación con el dueño o clan, contramedidas y recompensas cuando apliquen. |
| Objeto, logro o título | Obtención o condición exacta, requisitos, alcance por bruto o cuenta, uso o umbral, efecto, disponibilidad y referencia cruzada. |
| Modo o sistema | Qué se hace, dónde se accede, requisitos, cupos o calendario cuando existan, resultado de ganar o perder, recompensas, impacto sobre progresión y ejemplo. |

Separar visualmente **Regla del juego**, **Ejemplo** y **Consejo** cuando convivan en una ficha. Para recomendar un atributo, explicitar el objetivo del jugador, el ataque o efecto que aprovecha el atributo, el perfil del arma, el grado supuesto y un escenario donde otra elección sea razonable. Comparar las opciones que el juego ofrece al subir de nivel. Una mejora de daño por golpe, de turnos, de supervivencia y de consistencia resuelve problemas diferentes.

Ejemplo de criterio editorial para Shuriken. Si buscás daño por lanzamiento, el coeficiente directo de Agilidad es 0,15 por punto y el de Fuerza es 0,10, antes de azar, redondeos y modificadores. La Agilidad también ayuda en las cadenas de ataque. Para actuar más seguido importa la Velocidad y para aguantar golpes importan los PV. Las recomendaciones se revisan si un modificador altera el tipo de ataque o si el bruto usa otras armas a menudo. [Evidencia y casos de comprobación](FUENTES.md#casos-verificados-para-redactar-y-probar)

## Fase 0. Referencia y alcance

- [x] **0.1 Registrar la revisión.** EternalTwin está clonado fuera del repositorio de la wiki y `git rev-parse HEAD` confirma la revisión fijada. La URL, SHA, fecha y versión quedan en `data/source-revision.json`. El clon no forma parte del artefacto publicado. Los comandos reproducibles están en [FUENTES.md](FUENTES.md).
- [x] **0.2 Comparar con el juego accesible.** El 2 de diciembre de 2026 se revisaron el historial público de cambios, la versión `2.101.6` de `core/src/Version.ts` en el commit fijado y el bundle servido por el juego. El commit es posterior al último lanzamiento anotado en el changelog, por lo que la versión visible coincide, aunque el SHA del despliegue no se publica. La wiki llevará la revisión y la versión observada con esta limitación visible.
- [x] **0.3 Cerrar el alcance de la revisión.** Reconciliar el esquema y las tablas de reglas con [COBERTURA.md](COBERTURA.md). Clasificar cada entrada como disponible, condicional, histórica o pendiente, con evidencia antes de publicarla con ese estado. Verificar modos declarados como `CUSTOM` y objetos con disponibilidad dudosa recorriendo su acceso real en el cliente y el servidor.
- [x] **0.4 Preparar créditos.** Identificar a EternalTwin y enlazar el código consultado y el juego. Usar redacción, diseño e ilustraciones propias. Si se incorpora material de terceros, verificar su permiso y registrar pieza, autor, origen, licencia y modificaciones. El README distingue PolyForm Noncommercial 1.0.0 para código y CC BY-NC-SA 4.0 para recursos del juego. [README de EternalTwin](https://gitlab.com/eternaltwin/labrute/labrute-react/-/blob/fec565d6800c022e4e906255cb625603c9de4e94/README.md)

## Fase 1. Estructura y compilación

- [x] **1.1 Crear el proyecto.** En `/home/isuarez/code/bruto-wiki`, inicializar Git si hace falta, conservar estos tres documentos y crear el proyecto Astro con npm y TypeScript. Fijar una versión LTS de Node compatible con la versión de Astro escogida, usar la misma en local y CI, guardar el lockfile y documentar `npm ci`. Usar Astro con `output: 'static'` y directorios con `index.html`. [Rutas estáticas de Astro](https://docs.astro.build/en/guides/routing/)
- [x] **1.2 Separar datos y texto.** Crear `data/game/` para catálogos, reglas, referencias y relaciones verificadas. Crear `src/content/es/` y `src/content/en/` para los artículos y `src/i18n/` para textos de interfaz. Definir un esquema validado al compilar. [Colecciones de Astro](https://docs.astro.build/en/guides/content-collections/)
- [x] **1.3 Generar las páginas.** Crear portadas, plantilla de artículo, índices y rutas dinámicas con `getStaticPaths()` para detalles de catálogo. Generar un índice de rutas a partir de IDs y slugs. Añadir `404.html` con enlaces de vuelta a ambas portadas. Probar carga directa y recarga de una ficha por idioma.
- [x] **1.4 Configurar prefijos.** Permitir compilación local en `/` y de proyecto en `/bruto-wiki/`. Para un repo de proyecto, usar `site: 'https://<owner>.github.io'` y `base: '/bruto-wiki'`, ajustado al nombre real. Centralizar enlaces internos y activos con `import.meta.env.BASE_URL`. Probar estilos, iconos, anclas, búsqueda y rutas desde el prefijo. [Astro en GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [x] **1.5 Crear comandos.** `npm run dev` para edición, `npm run check` para Astro y validación de contenido, `npm run build` para generar `dist/` e indexarlo, `npm run preview` para servir los HTML compilados, y `npm run test` para las pruebas del sitio construido. Registrar comandos y requisitos en el README de la wiki.

### Contrato de datos

| Archivo o colección | Campos mínimos y reglas |
| --- | --- |
| `data/source-revision.json` | URL del repo, SHA completo, fecha de commit y, si se pudo comprobar, identificación del despliegue o versión. |
| `data/game/sources.json` | ID de evidencia, ruta relativa al repositorio, símbolo y, si procede, rango de líneas en la revisión. Las páginas generan permalinks con el SHA. |
| `data/game/*.json` | ID estable, categoría, condición de acceso, IDs de evidencia, valores tipados con unidades y grados cuando correspondan, excepciones por modo y relaciones. |
| `src/content/{es,en}/` | Mismo `id` por traducción, `slug` propio, título, resumen, alias, secciones y cuerpo. Las tablas consumen el mismo registro numérico. Usar IDs de sección estables cuando deban sobrevivir al cambio de idioma. |
| Relaciones | Cada registro puede indicar origen, destino, tipo y condición. Tipos iniciales `affects`, `synergy`, `counter`, `exception`, `obtained-in`. Incluir evidencia y una explicación breve traducida cuando se muestra la relación. |

- [x] **1.6 Validar los datos.** Rechazar IDs, rutas o anclas duplicadas, traducciones ausentes, vínculos internos rotos, referencias sin evidencia y grados incompletos en entidades que los ofrecen. Rechazar nombres de archivo usados como enlaces absolutos sin prefijo. Permitir ceros y negativos, e identificar valores ausentes con `null` cuando signifique «no aplica». Verificar que una modificación numérica se refleja igual en ambos idiomas.
- [x] **1.7 Preparar el proceso de extracción.** Crear un script local para leer catálogos y enumeraciones del clon fijado, sin ejecutar el servidor del juego. Guardar salida determinista y orden estable. Extraer datos simples de sus declaraciones, con un parser sintáctico cuando una expresión lo requiera. Revisar las reglas condicionales a mano y citar la rama que las aplica. Hacer que una expresión desconocida o una entrada omitida aparezca como error de extracción. Revisar el diff antes de sustituir datos.
- [x] **1.8 Probar una ficha completa.** Cargar Martillo y Shuriken con sus tres grados, Fuerza, Agilidad, Destreza y Culturista en ambos idiomas. Verificar una relación de cada lado y un permalink. Usar esta muestra para ajustar el contrato antes de redactar el resto.

## Fase 2. Navegación, idiomas y temas

- [x] **2.1 Construir la navegación.** Montar portadas, cabecera, menú móvil, migas de pan y un índice dentro de artículos largos. Añadir enlaces entre fichas y términos en su primera aparición. Mostrar el nivel de lectura en la estructura del contenido mediante explicaciones breves y secciones de detalle. Verificar que una ficha resulte accesible desde su índice sin JavaScript.
- [x] **2.2 Completar la internacionalización.** Cada página tendrá HTML con `lang="es"` o `lang="en"`, títulos, metadatos, tablas, navegación, explicaciones, búsqueda, mensajes de error y créditos en el idioma correcto. Los enlaces de idioma llevan al artículo equivalente y conservan anclas con equivalente. Mantener la URL como autoridad. Guardar la última elección y destacarla en la portada neutra, que mantiene visibles los dos enlaces. Un enlace profundo siempre abre el idioma de la URL. Usar nombres del juego en cada idioma, alias útiles y `Intl.NumberFormat` para números según la configuración regional.
- [x] **2.3 Implementar tema claro, oscuro y sistema.** Usar variables CSS para fondo, superficies, texto, bordes, enlaces, foco, tablas y estados. Mostrar un selector con etiquetas en ambos idiomas. «Sistema» toma `prefers-color-scheme` y sigue sus cambios. Aplicar la elección guardada con un script pequeño en el encabezado antes de pintar. Manejar almacenamiento bloqueado y usar la preferencia del sistema en CSS si JavaScript está deshabilitado. Al cambiar de artículo o idioma se conserva el tema.
- [x] **2.4 Implementar búsqueda estática.** Ejecutar `pagefind --site dist` después de Astro. Indexar el contenido principal con `data-pagefind-body` y excluir navegación y páginas de utilidad. Pagefind selecciona el índice según `html[lang]`. Añadir nombre alternativo del otro idioma en las fichas y alias como `latigo`, `whip`, `pantera` y `lobo` según corresponda. Configurar el directorio del bundle y el prefijo de resultados. Probar una coincidencia exacta, una consulta sin tilde, un alias cruzado, la consulta vacía y el caso sin resultados. Ofrecer índices como vía de navegación si falla el buscador. [Búsqueda por idioma](https://pagefind.app/docs/multilingual/), [configuración de subrutas](https://pagefind.app/docs/search-config/)
- [x] **2.5 Implementar índices y comparación.** Usar filtros de tipo y grado para armas, categoría para habilidades y grupos para logros. Conservar cada listado completo en HTML. El comparador acepta de dos a tres armas, cada una con su grado, y permite compartir la selección con parámetros de URL. Mostrar las mismas métricas en el mismo orden, con nombres, unidades y base común. Permitir cambiar, quitar y limpiar la selección. Ahorrar espacio en móvil con una vista apilada o desplazamiento limitado a la tabla.
- [x] **2.6 Validar lectura y accesibilidad.** Probar teclado, foco visible, etiquetas en controles, anuncio de estados de búsqueda, contraste AA en los dos temas y lectura a 320 px. Comprobar tamaño ampliado, menú móvil, tablas largas y movimiento reducido. Probar una lectura completa con JavaScript desactivado. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Fase 3. Redacción verificable del gameplay

Completar el [inventario de cobertura](COBERTURA.md) en paralelo con estas tareas. Terminar un conjunto temático en español e inglés antes de abrir el siguiente. Cada conjunto debe tener rutas, referencias y enlaces funcionales en el sitio de prueba.

- [x] **3.1 Primeros pasos y progresión.** Recorrer creación y celda, primera arena, XP y subida de nivel. Explicar las dos opciones, prerrequisitos, mejoras por grado, Destino, reinicio, ascensión y rango, con ejemplos distintos de lo que se conserva y se pierde. Mostrar cómo se obtienen nuevas opciones y qué se puede elegir.
- [x] **3.2 Atributos y combate.** Completar el glosario y explicar el orden de las acciones, sacar arma, elección de objetivo, ataques y tiradas, daño, críticos, contras y reversión, estados, final del combate y condiciones especiales. Añadir un combate corto anotado que enlace a los conceptos. Usar escenarios separados para cuerpo a cuerpo y lanzamiento. Verificar los casos de [FUENTES.md](FUENTES.md#casos-verificados-para-redactar-y-probar).
- [x] **3.3 Armas y consejos.** Publicar las 26 armas y la referencia de manos descubiertas. Cargar los seis tipos, todos los modificadores por grado y la probabilidad de extracción en su contexto. Redactar una recomendación condicionada para cada arma y un ejemplo por tipo. Validar interacciones entre arma, atributo, habilidad, acción y oponente. Comparar al menos un arma pesada, una de alcance y una de lanzamiento.
- [ ] **3.4 Habilidades y mascotas.** Cerrar 55 habilidades y cinco mascotas. Distinguir tipo, efectos pasivos, activación, objetivos, usos, recarga y fallos o excepciones por grado. Cubrir habilidades sin valores declarados directamente en la tabla rastreando su aplicación. Completar los requisitos entre perros, el escalado con el dueño, los casos de coexistencia, los ajustes del dueño y la interacción con efectos que atacan, capturan o controlan mascotas.
- [ ] **3.5 Modalidades.** Completar arena, clasificación, torneos, Battle Royale y modificadores diarios, con entrada, reglas por fase, horarios y zona cuando esté confirmada, consumo de peleas, final, recompensas y diferencias de progresión. Explicar cuándo el jugador recibe XP u oro y dónde vuelve a ver peleas. Publicar las 10 fichas de modificador, con sus excepciones y alcance por modo.
- [ ] **3.6 Clanes, guerras y jefes.** Redactar creación, requisitos, capacidad, ingreso, roles, puntos y clasificación. Explicar inscripción y selección en guerras, tipos, rondas, contrincantes y recompensas. Hacer las tres fichas de jefe con forma de acceso, lo que se consume, comportamiento, participación, efecto sobre el clan y recompensas.
- [ ] **3.7 Economía, dojo, inventario, logros y títulos.** Incluir fuentes y usos de oro, nuevas plazas o brutos, sacrificio y reinicio. Documentar los cinco objetos, logros por cuenta o bruto, umbrales de título, entradas especiales y alumnos de dojo. Extraer las 118 entradas de logros del catálogo y validar su disparador. Resolver los títulos que dependen de un logro mediante enlace.
- [ ] **3.8 Tejer relaciones y revisar consejos.** Enlazar cada arma a sus atributos, habilidades compatibles y límites. Desde la habilidad, ofrecer acceso a los tipos o armas afectados. Desde mascotas, enlazar los atributos del dueño y habilidades pertinentes. Revisar consejos con al menos un ejemplo contrario que cambie la decisión por objetivo, rival o modalidad.
- [ ] **3.9 Revisar los idiomas en paralelo.** Verificar equivalencia de alcance y significado, incluidas condiciones, signos, números, abreviaturas, nombres y ejemplos. Mantener términos consistentes con el glosario de cada idioma. Revisar por separado un recorrido completo en español y su equivalente en inglés.

## Fase 4. Pruebas de aceptación

| Prueba | Resultado esperado |
| --- | --- |
| Inicio → Agilidad → Destreza → arma | Se distingue una mejora del bruto de un modificador del arma y se identifica qué tirada se ve afectada. |
| Buscar `latigo`, `Whip`, `Destreza`, `Dexterity` y `Shuriken` | La ficha esperada aparece con el texto y la URL del idioma activo. Buscar un alias del otro idioma sigue abriendo la ficha traducida cuando el alias se ha registrado. |
| Abrir y comparar Martillo, Látigo y Shuriken | Los tres grados, signos y unidades coinciden con el origen. La comparación explica el impacto de cadencia, daño y alcance. |
| Alternar idioma desde ficha y desde un enlace de glosario | Se conserva la entidad y el ancla equivalente. El documento cambia de idioma y la preferencia de tema se mantiene. |
| Tema sistema, claro y oscuro | La vista sigue el sistema o respeta la alternativa guardada tras recargar y navegar. Funciona con almacenamiento bloqueado y conserva legibilidad sin JavaScript. |
| Carga directa y recarga en `/bruto-wiki/es/` y `/bruto-wiki/en/` | Portadas, fichas, activos, búsqueda, 404 y URL de comparación funcionan servidos como archivos. |
| Comparador con parámetros inválidos | Las selecciones válidas se conservan, se puede empezar de nuevo y la página sigue navegable. |
| Reglas con umbrales y excepciones | Las pruebas cubren diferencia de Agilidad, lanzamiento y armadura, Destreza y bloqueo, alcance y contra, restricciones de obtención y XP de arena frente a evento. |
| Catálogos | Todo ID esperado tiene destino en ambos idiomas, fuente, estado revisado y relaciones válidas donde se declaren. |
| Navegación móvil y por teclado | Desde cabecera, buscador e índice se llega a una ficha. Controles, foco, contraste y cuadros con datos funcionan en las cuatro combinaciones de idioma y tema. |

- [ ] **4.1 Automatizar controles.** Ejecutar las validaciones de datos y links sobre la salida final. Añadir pruebas de navegador para la tabla anterior, con un servidor estático que atienda bajo el prefijo real y sin reescritura de SPA. Usar Playwright para las comprobaciones de navegador y documentar la instalación de Chromium en local y CI. Incluir acceso por teclado a búsqueda y menú.
- [ ] **4.2 Auditar contenido.** Comparar todos los IDs con el inventario y tomar una muestra de valores de cada catálogo en los grados 1 y 3. Para cada regla de alto impacto en progresión, registrar un caso normal y uno de borde. Resolver o etiquetar los desacuerdos antes de publicar.
- [x] **4.3 Revisar metadatos.** Generar títulos y descripciones en ambos idiomas, URL canónica por ficha y enlaces `hreflang` recíprocos, con `x-default` para la entrada neutra cuando corresponda. Generar sitemap con el dominio y prefijo reales y excluir utilidades como la 404. Comprobar el HTML directamente.
- [ ] **4.4 Medir peso y legibilidad.** Medir el artefacto construido y la primera carga de portada y de una ficha sin caché. Como presupuesto inicial del proyecto, apuntar a 25 MB para `dist/` y a 250 KB transferidos para la carga inicial de una ficha típica, excluido el buscador que se carga al usarlo. Registrar cómo se midió. Revisar resultados en móvil y en los cuatro pares idioma/tema.

## Fase 5. GitHub Pages

GitHub Pages aloja HTML, CSS, JavaScript y archivos estáticos. El sitio publicado admite hasta 1 GB y GitHub recomienda hasta 1 GB para el repositorio fuente. El límite blando de ancho de banda es de 100 GB al mes. El despliegue vence tras 10 minutos y el límite blando de 10 builds por hora no se aplica a un workflow personalizado de Actions. Un repositorio público permite usar GitHub Free. Los presupuestos de la fase 4 son objetivos propios y dejan margen para crecer. [Qué es GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [límites oficiales](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

- [ ] **5.1 Preparar CI.** En pull requests, ejecutar instalación reproducible, validación, build estático e indexado, pruebas y medición. Para publicar, usar un workflow disparado en `main` y manualmente, con concurrencia para evitar despliegues simultáneos. Usar el mismo Node y lockfile en ambas rutas.
- [x] **5.2 Preparar deploy.** Configurar `configure-pages`, `upload-pages-artifact` para `dist/` y `deploy-pages`. Usar versiones soportadas de las acciones al implementar. Dar `contents: read` al build y los permisos `pages: write` e `id-token: write` al job de deploy que depende del build y usa el entorno `github-pages`. Subir exclusivamente el artefacto verificado. [Workflows de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [ ] **5.3 Habilitar Pages en el repo autorizado.** Confirmar propietario, rama y nombre real del repo antes de configurar Settings → Pages → GitHub Actions. Mantener el flujo listo para ejecutar si los permisos para habilitar Pages dependen del dueño. Usar el prefijo que corresponda al repo escogido.
- [ ] **5.4 Probar la publicación.** Abrir la URL informada por el job de deploy. Probar ambas portadas, una ficha profunda por idioma, el resultado de búsqueda, el cambio de idioma y tema, la 404 y el prefijo de recursos. Registrar URL, commit y resultado. Si un despliegue introduce un problema, revertir el commit problemático y comprobar el despliegue restaurado.
- [ ] **5.5 Cerrar la entrega.** Documentar en el README cómo instalar, editar, verificar, publicar y actualizar. Marcar terminada la publicación cuando la URL real funcione. Para la entrega de un build local, dejar la verificación remota como pendiente explícito.

## Fase 6. Actualizar cuando cambie el juego

- [ ] **6.1 Comparar revisiones.** Guardar SHA anterior y candidato. Comparar catálogos, resolución de combate, progresión, calendario, modos y traducciones con `git diff`. Actualizar los IDs esperados y mantener los enlaces de fichas movidas mediante redirecciones estáticas o anclas de compatibilidad.
- [ ] **6.2 Aplicar cambios.** Regenerar catálogos afectados y revisar los diffs numéricos. Actualizar artículos, logros, relaciones, consejos y pruebas impactados en ambos idiomas. Actualizar fecha y revisión en las fichas pertinentes, con nota breve cuando haya un cambio de reglas para el jugador.
- [ ] **6.3 Verificar y publicar.** Repetir pruebas del prefijo, paridad de idiomas, búsqueda, accesibilidad y casos de gameplay cambiados. Publicar a partir de CI en verde y verificar la versión servida. Registrar el SHA y el estado de cobertura en la bitácora.
