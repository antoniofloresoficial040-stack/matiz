# Plantillas de GitHub Actions

Estos workflows son **opt-in**: están listos para estudiar y usar, pero no se ejecutan mientras permanezcan en `docs/workflow-examples/`. Así el propietario decide qué automatizaciones y permisos activa.

## Catálogo

| Archivo | Disparador | Resultado |
| --- | --- | --- |
| `ci.yml` | Push, pull request o manual | Prueba Node.js 20/22 y valida el código. |
| `codeql.yml` | Push, pull request, semanal o manual | Analiza JavaScript con CodeQL. |
| `pages.yml` | Push a `main` o manual | Publica la aplicación en GitHub Pages. |
| `labeler.yml` | Pull request | Etiqueta la PR por rutas modificadas. |
| `release-drafter.yml` | PR y push a `main` | Mantiene un borrador de la próxima release. |
| `release.yml` | Tag `v*.*.*` | Verifica la versión y publica una release. |

## Activar una plantilla desde github.com

1. Abre el archivo que quieras activar, por ejemplo `ci.yml`.
2. Copia su contenido.
3. En la pestaña **Code**, pulsa **Add file → Create new file**.
4. Como nombre escribe `.github/workflows/ci.yml`.
5. Pega el contenido y confirma el commit mediante una pull request.
6. Abre la pestaña **Actions** para observar la ejecución.

Empieza por `ci.yml`. Activa `pages.yml` cuando quieras publicar la demo y `codeql.yml` para explorar el análisis de seguridad.

## Permisos

Cada plantilla declara permisos mínimos. Antes de activarla, revisa la sección `permissions` y las Actions externas que utiliza. En **Settings → Actions → General**, configura el repositorio para permitir las Actions necesarias y usa permisos de lectura por defecto.

`pages.yml` también necesita que **Settings → Pages → Source** esté configurado como **GitHub Actions**. CodeQL y algunas opciones de seguridad pueden depender del tipo y configuración del repositorio.
