<p align="center">
  <img src="docs/assets/readme-hero.svg" alt="Matiz, paletas de color con criterio" width="100%">
</p>

<p align="center">
  <a href="test/color.test.js"><img alt="7 pruebas" src="https://img.shields.io/badge/pruebas-7%20passing-12B76A.svg"></a>
  <a href="docs/workflow-examples/"><img alt="GitHub Actions listas" src="https://img.shields.io/badge/GitHub%20Actions-listas%20para%20activar-2088FF.svg"></a>
  <a href="LICENSE"><img alt="Licencia MIT" src="https://img.shields.io/badge/licencia-MIT-6750A4.svg"></a>
  <a href="CHANGELOG.md"><img alt="Versión 1.0.0" src="https://img.shields.io/badge/versión-1.0.0-101828.svg"></a>
</p>

<p align="center">
  Genera una escala de color accesible, copia sus variables CSS y expórtala en JSON.<br>
  <strong>Un proyecto pequeño creado para enseñar cómo puede organizarse un repositorio semi-profesional.</strong>
</p>

<p align="center">
  <a href="docs/GITHUB_SHOWCASE.md"><strong>Recorrido por GitHub</strong></a>
  ·
  <a href="docs/workflow-examples/">Activar Actions</a>
  ·
  <a href="https://github.com/antoniofloresoficial040-stack/matiz/issues/new/choose">Proponer una mejora</a>
</p>

---

## ¿Qué es Matiz?

**Matiz** convierte un color hexadecimal en una escala de 11 tonos. Para cada muestra calcula si es mejor usar texto claro u oscuro según el contraste WCAG. Funciona directamente en el navegador y no tiene dependencias de producción.

- 🎨 Escalas desde `50` hasta `950`.
- ♿ Contraste de texto calculado con WCAG 2.x.
- 📋 Copia un tono o todas las variables CSS.
- 📦 Exporta la paleta en JSON.
- 🔗 Comparte una paleta mediante URL.
- ⌨️ Interfaz responsive y operable con teclado.
- 🪶 HTML, CSS y JavaScript nativos.

## Inicio rápido

Necesitas [Node.js 20 o posterior](https://nodejs.org/) únicamente para ejecutar las comprobaciones. La aplicación no requiere compilación.

```bash
git clone https://github.com/antoniofloresoficial040-stack/matiz.git
cd matiz
npm ci
npm test
python3 -m http.server 8080
```

Después abre <http://localhost:8080>. También puedes abrir `index.html`, aunque un servidor local evita restricciones de módulos ES en algunos navegadores.

### Comandos

| Comando | Para qué sirve |
| --- | --- |
| `npm test` | Ejecuta las pruebas unitarias con el test runner de Node.js. |
| `npm run lint` | Comprueba la sintaxis del JavaScript. |
| `npm run check` | Ejecuta todas las validaciones preparadas para CI. |

## Anatomía del repositorio

```text
matiz/
├── .github/          # Formularios, plantillas, configuración y Dependabot
├── docs/             # Arquitectura, versiones y workflows opcionales
├── src/              # Lógica de color e interacción de la interfaz
├── test/             # Pruebas unitarias
├── index.html        # Aplicación estática
├── styles.css        # Sistema visual responsive
└── CHANGELOG.md      # Historial legible de versiones
```

## GitHub como laboratorio

Este repositorio no solo contiene una aplicación. También incluye piezas habituales de un proyecto mantenible:

| Área | Implementación |
| --- | --- |
| Integración continua | Plantilla opt-in con Node.js 20/22, lint y tests |
| Seguridad | CodeQL opt-in, política de seguridad y actualización de Actions |
| Colaboración | Issue Forms, plantilla de PR, CODEOWNERS y código de conducta |
| Mantenimiento | Dependabot y plantillas para Labeler y Release Drafter |
| Entrega | Workflows listos para GitHub Pages y releases mediante tags `v*` |
| Versionado | Semantic Versioning, Conventional Commits y changelog |
| Documentación | Arquitectura, ADR, roadmap y guía de releases |

Los workflows se distribuyen como **plantillas opt-in** para que el laboratorio no ejecute automatizaciones sin decisión del propietario. Se activan copiándolos a `.github/workflows/` según la [guía de Actions](docs/workflow-examples/README.md).

Consulta **[GitHub Showcase](docs/GITHUB_SHOWCASE.md)** para saber dónde aparece cada función y cómo probarla.

## Versionado

Matiz sigue [Semantic Versioning](https://semver.org/lang/es/) (`MAJOR.MINOR.PATCH`). La versión actual del código es **1.0.0** y los cambios se documentan en [CHANGELOG.md](CHANGELOG.md).

El proceso completo para preparar `v1.0.1`, `v1.1.0` o `v2.0.0` está en [docs/RELEASING.md](docs/RELEASING.md).

## Contribuir

Las propuestas son bienvenidas. Antes de enviar cambios:

1. Lee [CONTRIBUTING.md](CONTRIBUTING.md).
2. Abre un issue con la plantilla adecuada.
3. Ejecuta `npm run check`.
4. Crea una pull request pequeña y explicada.

Al participar aceptas el [Código de conducta](CODE_OF_CONDUCT.md). Los problemas de seguridad deben notificarse según [SECURITY.md](SECURITY.md), no mediante un issue público.

## Licencia

Distribuido bajo la licencia [MIT](LICENSE). © 2026 Antonio Flores.
