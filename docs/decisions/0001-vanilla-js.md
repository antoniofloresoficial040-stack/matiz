# ADR-0001: usar JavaScript nativo y despliegue estático

- **Estado:** Aceptada
- **Fecha:** 2026-07-10

## Contexto

Matiz necesita una interfaz pequeña, cálculos de color deterministas y un despliegue demostrable con GitHub Pages. El proyecto también debe resultar legible para personas que están explorando la estructura de un repositorio.

## Decisión

Usar HTML, CSS y módulos ES nativos, sin framework ni dependencias de producción. Las pruebas se ejecutan con `node:test` y Pages sirve una selección de archivos sin compilación.

## Consecuencias

### Positivas

- Arranque inmediato y pocas piezas que mantener.
- Auditoría sencilla de código y dependencias.
- Carga rápida y despliegue portable.
- La lógica pura se prueba sin simular el DOM.

### Negativas

- No hay componentes ni estado proporcionados por un framework.
- El soporte de navegadores depende de módulos ES y APIs modernas.
- Si la aplicación crece mucho, habrá que revisar la estructura.

## Alternativas consideradas

- **React/Vite:** buena experiencia de desarrollo, pero añade complejidad innecesaria al alcance actual.
- **Aplicación de servidor:** permitiría cuentas y sincronización, pero aumentaría coste, seguridad y mantenimiento.
