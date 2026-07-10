# Publicar una versión

Matiz usa [Semantic Versioning](https://semver.org/lang/es/) y mantiene un changelog con el formato de [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## Antes de empezar

- La rama `main` debe estar actualizada y en verde.
- El borrador creado por Release Drafter debe reflejar las PR fusionadas.
- No debe haber cambios locales sin revisar.

## Preparar la versión

Para una versión `1.1.0`:

1. Crea una rama de release.
2. Actualiza la versión sin crear tag todavía:

   ```bash
   npm version 1.1.0 --no-git-tag-version
   ```

3. Mueve las entradas relevantes de `[Unreleased]` a `[1.1.0]` en `CHANGELOG.md` y añade la fecha.
4. Actualiza la versión visible en `index.html` y, si procede, en `README.md`.
5. Ejecuta:

   ```bash
   npm ci
   npm run check
   ```

6. Abre y fusiona una PR titulada `chore(release): 1.1.0`.

## Etiquetar y publicar

Sobre el commit de `main` ya fusionado:

```bash
git checkout main
git pull --ff-only
git tag -s v1.1.0 -m "Matiz v1.1.0"
git push origin v1.1.0
```

Si la plantilla `docs/workflow-examples/release.yml` está activada como `.github/workflows/release.yml`, el workflow **Release**:

1. Verifica que `v1.1.0` coincide con `package.json`.
2. Ejecuta las comprobaciones.
3. Publica una GitHub Release con notas generadas automáticamente.

Sin el workflow activo, crea la release manualmente desde **Releases → Draft a new release** usando el mismo tag.

Si no se dispone de firma GPG, se puede usar un tag anotado (`git tag -a`), aunque los tags firmados ofrecen mejor trazabilidad.

## Corregir un fallo de publicación

No reutilices un tag que ya se haya distribuido. Corrige el problema y publica una nueva versión `PATCH`. Solo elimina una release o un tag si falló antes de ser consumido y el equipo ha acordado hacerlo.

## Conventional Commits

Los títulos de PR siguen, de forma ligera:

- `feat: exportar en formato X` → nueva función.
- `fix: corregir el contraste` → corrección.
- `docs: explicar Pages` → documentación.
- `chore: actualizar Action` → mantenimiento.
- `refactor: simplificar mezcla RGB` → cambio interno.

El impacto SemVer lo decide la persona mantenedora al preparar la release.
