# Picewb

Base técnica para una plataforma científica personal. `Picewb` es el nombre del repositorio, no una identidad pública aprobada.

## Estado

Fases 0 y 1 cerradas: configuración reproducible, página técnica `DEMO`, validación de entorno y adaptadores mínimos de Supabase. No existen todavía interfaz pública final, Auth, migraciones de negocio, CRUD, panel administrativo, IA, PDF ni animaciones narrativas.

## Requisitos

- Node.js 20.19 o posterior
- npm 10 o posterior (incluido con Node)

El cierre reproducible requiere generar y conservar `package-lock.json`. El entorno de autoría bloqueó el registro npm; véase la limitación al final.

- Para e2e: navegador Chromium de Playwright

Los comandos son compatibles con PowerShell, CMD y shells POSIX: no dependen de asignaciones inline de variables ni scripts Bash.

## Instalación

```sh
npm ci
cp .env.example .env.local
```

Copiar el archivo de entorno es opcional en Fase 1. En PowerShell puede usarse `Copy-Item .env.example .env.local`.

## Variables de entorno

- `NEXT_PUBLIC_SUPABASE_URL`: URL pública opcional del proyecto.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: clave pública anon/publishable opcional; debe acompañar a la URL.
- `SUPABASE_SERVICE_ROLE_KEY`: secreto opcional y exclusivamente de servidor. No se necesita en esta fase.

El build local funciona con todas ausentes. Nunca completar `.env.example` con valores reales ni usar `NEXT_PUBLIC_` para secretos.

## Comandos

| Comando                                   | Función                    |
| ----------------------------------------- | -------------------------- |
| `npm run dev`                             | servidor local             |
| `npm run format` / `npm run format:check` | escribir/comprobar formato |
| `npm run lint`                            | ESLint                     |
| `npm run typecheck`                       | TypeScript estricto        |
| `npm test`                                | pruebas unitarias y smoke  |
| `npm run test:e2e`                        | navegación Playwright      |
| `npm run build`                           | build de producción        |
| `npm run check`                           | comprobaciones sin e2e     |

Antes del primer e2e, instalar Chromium con `npx playwright install chromium`. En Linux puede requerir `npx playwright install --with-deps chromium`.

## Clone-to-green verificado

Desde una clonación limpia y sin secretos:

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

## Estructura principal

- `src/app`: App Router, página técnica y CSS Modules.
- `src/domain/config`: esquemas Zod públicos/privados.
- `src/infrastructure/supabase`: fábricas server/browser sin tablas asumidas.
- `src/test` y `tests/e2e`: configuración y pruebas.
- `docs/decisions`: ADR de decisiones aprobadas.
- `.github/workflows/quality.yml`: CI reproducible sin despliegue.

Los presupuestos iniciales se documentan en `docs/performance-budgets.md`. El alcance y las aprobaciones están en `docs/phase-0-approval.md` y `docs/phase-1-approval.md`. No comenzar Fase 2 sin revisión explícita.

## Cierre de Fase 1

La secuencia clone-to-green se completó correctamente el 2026-07-25, incluido `npm ci`, formato, lint, tipos, pruebas unitarias, build y Playwright. `docs/phase-1-approval.md` conserva los resultados; `docs/phase-1-blocker.md` queda como registro histórico del bloqueo resuelto. La Fase 2 sigue sin autorización.
