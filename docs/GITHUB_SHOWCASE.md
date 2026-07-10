# Recorrido por las funciones de GitHub

Este documento convierte el repositorio en una pequeña visita guiada. Algunas funciones se ven en el código y otras aparecen en la interfaz de GitHub después de fusionar la pull request en `main`.

## Mapa rápido

| Función | Dónde verla | Cómo probarla |
| --- | --- | --- |
| README y badges | Portada del repositorio | Abre la pestaña **Code**. |
| Actions | `docs/workflow-examples/` | Revisa las seis plantillas y activa la que quieras probar. |
| Pull requests | `.github/PULL_REQUEST_TEMPLATE.md` | Crea una PR y observa la lista de comprobación. |
| Issue Forms | `.github/ISSUE_TEMPLATE/` | Pulsa **Issues → New issue**. |
| CODEOWNERS | `.github/CODEOWNERS` | Una PR solicita revisión al propietario automáticamente. |
| Etiquetado | `.github/labeler.yml` | Modifica `docs/`, `src/` o `.github/` en una PR. |
| Dependabot | `.github/dependabot.yml` | Abre **Insights → Dependency graph → Dependabot**. |
| CodeQL | `docs/workflow-examples/codeql.yml` | Actívalo y abre **Security → Code scanning**. |
| Política de seguridad | `SECURITY.md` | Abre **Security → Policy**. |
| GitHub Pages | `docs/workflow-examples/pages.yml` | Actívalo desde **Settings → Pages**. |
| Release Drafter | `.github/release-drafter.yml` | Fusiona PRs etiquetadas y consulta el borrador de release. |
| Releases y tags | `docs/workflow-examples/release.yml` | Actívalo y publica un tag siguiendo `RELEASING.md`. |
| Changelog | `CHANGELOG.md` | Compara las entradas de cada versión. |
| Comunidad | `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SUPPORT.md` | Abre **Insights → Community Standards**. |
| Decisiones técnicas | `docs/decisions/` | Lee el ADR y su contexto. |

## 1. Pull request y revisión

La plantilla pide explicar **qué cambia**, **por qué** y **cómo se verificó**. Al activar la plantilla de CI, GitHub ejecuta las mismas comprobaciones que `npm run check`. CODEOWNERS deja claro quién mantiene el repositorio y el etiquetador puede clasificar la PR por archivos.

Una revisión de ejemplo puede probar:

1. Abrir la pestaña **Files changed**.
2. Añadir un comentario en una línea.
3. Sugerir un cambio con el botón de sugerencia.
4. Aprobar o solicitar cambios.
5. Fusionar con **Squash and merge** para mantener un historial legible.

## 2. Issues, etiquetas y milestones

Los formularios estructurados evitan reportes sin contexto. Hay formularios separados para errores, propuestas y preguntas. Un conjunto útil de etiquetas sería:

- `type: bug`, `type: feature`, `type: docs`
- `priority: high`, `priority: medium`, `priority: low`
- `status: triage`, `status: blocked`
- `good first issue`, `help wanted`

Agrupa issues en milestones como `v1.1.0` para ver el porcentaje de avance de una versión.

## 3. Actions

Las seis automatizaciones se ofrecen como plantillas en [`workflow-examples/`](workflow-examples/). No consumen minutos ni solicitan permisos hasta que el propietario decide activarlas. La guía del directorio explica cómo copiar cada una a `.github/workflows/` desde la interfaz de GitHub.

El repositorio separa responsabilidades:

- **CI**: sintaxis y pruebas en Node.js 20 y 22.
- **CodeQL**: análisis estático en pushes, PRs y semanalmente.
- **Pages**: empaqueta solo los archivos públicos y despliega la web.
- **Labeler**: etiqueta PRs según las rutas modificadas.
- **Release Drafter**: construye las notas de la próxima versión.
- **Release**: comprueba versión, prueba el código y publica al recibir un tag.

Una vez activadas, en cada ejecución puedes explorar logs, tiempos, permisos, artefactos y reintentos.

## 4. Seguridad y dependencias

Aunque Matiz no tiene dependencias de producción, Dependabot comprueba npm y queda preparado para mantener las GitHub Actions cuando se activen. La política explica qué versiones reciben soporte y cómo comunicar una vulnerabilidad de forma privada.

En **Security** se pueden explorar:

- Dependabot alerts.
- Code scanning alerts.
- Secret scanning.
- Private vulnerability reporting.
- Security advisories.

Las opciones exactas dependen de la configuración y del plan de la cuenta.

## 5. Pages y entornos

Al activarlo, el workflow de Pages crea un artefacto `_site` y lo despliega en el entorno `github-pages`. El entorno conserva el historial de despliegues y la URL. La aplicación no necesita proceso de build.

Para probarlo, copia `pages.yml` a `.github/workflows/`, selecciona **GitHub Actions** como fuente en **Settings → Pages** y ejecútalo manualmente o mediante un push a `main`.

## 6. Versiones y releases

El proyecto usa SemVer:

- `PATCH` (`1.0.1`): corrección compatible.
- `MINOR` (`1.1.0`): función compatible.
- `MAJOR` (`2.0.0`): cambio incompatible.

La configuración de Release Drafter prepara notas a partir de las etiquetas de las PR cuando se activa su workflow. La plantilla de release verifica que el tag `v1.1.0` coincida con la versión de `package.json` antes de publicar. La guía exacta está en [RELEASING.md](RELEASING.md).

## 7. Funciones opcionales desde Settings

Para completar el laboratorio, el propietario puede activar:

- **Discussions** para preguntas, anuncios e ideas.
- **Projects** para una vista de tabla o kanban del roadmap.
- **Wiki** si se quiere experimentar con documentación fuera del repositorio.
- **Automatically delete head branches** tras fusionar PRs.
- Reglas de protección de `main`: PR obligatoria, CI obligatoria y conversación resuelta.
- **Squash merge** como método recomendado.
- Imagen social personalizada usando `docs/assets/social-preview.png`.

No todas estas opciones deben usarse en un proyecto real: el objetivo es escoger las que reduzcan trabajo y mejoren la colaboración.
