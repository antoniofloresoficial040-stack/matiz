# Arquitectura

## Contexto

Matiz es una aplicación estática de una sola página. Recibe un color hexadecimal, genera una escala y calcula el contraste de cada tono. El objetivo técnico es ser fácil de entender, alojar y mantener.

## Componentes

```mermaid
flowchart LR
  U[Persona usuaria] --> UI[index.html + styles.css]
  UI --> APP[src/app.js]
  APP --> COLOR[src/color.js]
  APP --> LS[(localStorage)]
  APP --> URL[URL compartible]
  TEST[test/color.test.js] --> COLOR
  PAGES[GitHub Pages] --> UI
```

### `src/color.js`

Núcleo funcional sin acceso al DOM. Normaliza hexadecimal, mezcla RGB, calcula luminancia relativa y contraste, genera la escala y serializa variables CSS. Al no depender del navegador puede probarse directamente con Node.js.

### `src/app.js`

Capa de presentación. Lee y valida controles, conserva el último color, sincroniza la URL, renderiza muestras y ofrece acciones de copia y descarga.

### Interfaz estática

`index.html` define la semántica y `styles.css` el sistema visual. No existe bundler: GitHub Pages sirve los archivos públicos sin transformación.

## Flujo de datos

1. Se obtiene un color desde la URL, `localStorage` o el valor predeterminado.
2. `normalizeHex` valida y canonicaliza el valor.
3. `generatePalette` produce 11 tonos y el texto con mejor contraste.
4. La aplicación renderiza botones accesibles para copiar cada tono.
5. Las exportaciones se generan en memoria; ningún dato sale del navegador.

## Calidad

- Funciones puras para facilitar pruebas.
- Cero dependencias en producción y superficie de ataque pequeña.
- Mejora progresiva: portapapeles con fallback.
- CI en dos versiones LTS de Node.js.
- CodeQL y Dependabot para la automatización.

## Límites conocidos

La escala mezcla canales RGB; no garantiza uniformidad perceptual como OKLCH. Para una herramienta de diseño avanzada se debería adoptar un espacio perceptual, ampliar tests visuales y realizar una auditoría de accesibilidad manual.
