# Contribuir a Matiz

Gracias por dedicar tiempo al proyecto. Esta guía busca que una contribución sea fácil de revisar y mantener.

## Antes de escribir código

- Para un error reproducible, usa el formulario **Reportar un error**.
- Para una idea, usa **Proponer una mejora** y explica el problema antes de la solución.
- Para una duda breve, usa **Hacer una pregunta**.
- Para una vulnerabilidad, sigue [SECURITY.md](SECURITY.md) y no publiques detalles en un issue.

Los cambios grandes deben acordarse primero en un issue.

## Entorno local

```bash
git clone https://github.com/antoniofloresoficial040-stack/matiz.git
cd matiz
npm ci
npm run check
python3 -m http.server 8080
```

Se requiere Node.js 20 o posterior. No hay dependencias de producción.

## Flujo recomendado

1. Crea un fork o una rama desde `main` actualizada.
2. Usa un nombre descriptivo como `feat/oklch-export` o `fix/invalid-hex`.
3. Mantén cada cambio enfocado en un único problema.
4. Añade o ajusta pruebas cuando cambie la lógica.
5. Actualiza documentación y `[Unreleased]` si el cambio es visible.
6. Ejecuta `npm run check` antes de subir cambios.
7. Abre una pull request y completa la plantilla.

## Estilo

- Dos espacios de indentación; `.editorconfig` contiene la configuración.
- Módulos ES y funciones pequeñas para la lógica.
- Nombres de código en inglés; interfaz y documentación principal en español.
- HTML semántico, foco visible y controles operables con teclado.
- Sin una dependencia nueva si la plataforma resuelve razonablemente el problema.

Los títulos de PR pueden seguir Conventional Commits:

```text
feat: exportar variables SCSS
fix: validar colores de tres dígitos
docs: ampliar la guía de Pages
```

## Pull requests

Una PR lista para revisión debe:

- Explicar el motivo y el enfoque.
- Enlazar el issue correspondiente, si existe.
- Incluir capturas para cambios visuales.
- Tener CI en verde.
- Evitar cambios no relacionados.

La persona mantenedora puede solicitar cambios. El método preferido de integración es **Squash and merge**.

## Código de conducta

Toda participación está sujeta al [Código de conducta](CODE_OF_CONDUCT.md). Critica ideas, no personas, y asume buena intención.
