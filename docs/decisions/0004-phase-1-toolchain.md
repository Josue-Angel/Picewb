# ADR 0004: toolchain reproducible de Fase 1

- **Estado:** aceptada
- **Fecha:** 2026-07-25

## Contexto

La base debe ser sencilla de reproducir, incluida en Windows, y verificar límites entre cliente y servidor.

## Decisión

Se usará Node.js 24 como versión mínima y una única aplicación Next.js App Router con `src/`, TypeScript estricto y npm con lockfile obligatorio para cerrar la fase. CSS Modules es la estrategia visual. ESLint, Prettier, Vitest y Playwright cubren calidad. Zod valida entornos separados: el esquema público acepta únicamente valores publicables y el esquema privado vive en un módulo `server-only`.

Los adaptadores mínimos de Supabase usan `@supabase/ssr` y `@supabase/supabase-js`; sus fábricas devuelven `null` cuando no hay configuración local, para que las comprobaciones no necesiten credenciales. La CI usa `npm ci` y no despliega.

## Consecuencias

Añadir una variable pública exige decisión explícita y prueba de exposición. La ausencia de configuración deshabilita Supabase con seguridad en Fase 1; los casos de uso futuros deberán tratarla como error operativo, no como conexión ficticia.
