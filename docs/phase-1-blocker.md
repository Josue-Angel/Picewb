# Bloqueo de cierre de Fase 1

- **Estado:** verificación bloqueada; fase no aprobada
- **Fecha:** 2026-07-25
- **Commit base revisado:** `b0b4817`

## Diagnóstico seguro

El entorno usa Node.js 20.20.2 y npm 11.4.2. El registro efectivo es el oficial, `https://registry.npmjs.org/`. No había `package-lock.json`. El único `.npmrc` heredado relevante era `/root/.nvm/.npmrc` y contenía `package-lock=false`, sin credenciales; se añadió un `.npmrc` de proyecto que fija el registro oficial y habilita el lockfile.

El entorno tiene un proxy HTTP/HTTPS administrado. Tanto `npm ping --registry=https://registry.npmjs.org/` como la resolución del paquete devolvieron `E403` y `403 Forbidden` desde el túnel de red antes de poder descargar dependencias. No se cambiaron TLS, certificados ni autenticación, y no se usaron mirrors.

## Trabajo de validación preparado

La CI ahora incluye `npm ci`, formato, lint, typecheck, unitarias, build, instalación de Chromium y e2e. El e2e comprueba foco/activación por teclado y ausencia de desbordamiento horizontal a 320 px. El reporte Playwright se conserva siete días solo ante fallo.

## Comandos para desbloquear en Windows

Ejecutar en PowerShell desde una red con acceso al registro oficial:

```powershell
npm config get registry
npm ping --registry=https://registry.npmjs.org/
npm install --package-lock-only
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
git status --short
```

El resultado esperado es `https://registry.npmjs.org/`, un `package-lock.json` nuevo y todas las comprobaciones en cero. Antes de aprobar la fase se debe revisar el lockfile, confirmar que no cambió `package.json`, incluirlo en Git, repetir la secuencia completa con `npm ci` y crear `docs/phase-1-approval.md` con resultados reales.

## Criterio pendiente

La existencia de configuración y pruebas no sustituye su ejecución. Fase 1 permanece abierta y Fase 2 no está autorizada.
