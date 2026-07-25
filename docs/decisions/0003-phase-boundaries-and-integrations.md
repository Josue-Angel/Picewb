# ADR 0003: límites de fases e integraciones previstas

- **Estado:** aceptada
- **Fecha:** 2026-07-25

## Contexto

Era necesario evitar que infraestructura futura condicionara la base reproducible.

## Decisión

Supabase sigue previsto para PostgreSQL, Auth y Storage, pero región, volumen, presupuesto y disponibilidad se decidirán con datos reales. Fase 1 solo añade adaptadores de cliente configurables: no Auth, tablas ni migraciones de negocio.

Groq y cualquier proveedor de IA quedan fuera de Fase 1. El primer PDF futuro será una ficha de investigación y la ficha técnica de modelo vendrá después; no se implementará ningún renderizador en esta fase. Tampoco se instalarán GSAP, Motion o Lenis.

## Consecuencias

Lint, pruebas y build deben funcionar sin un proyecto Supabase ni secretos reales. Proveedor de IA, tratamiento de datos, motor PDF, accesibilidad documental y operación de Supabase siguen aplazados a sus fases y ADR correspondientes.
