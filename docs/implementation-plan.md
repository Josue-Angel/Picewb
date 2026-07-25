# Arquitectura técnica y plan de implementación

## Arquitectura propuesta

Aplicación Next.js App Router desplegable como una unidad modular. Server Components realizan lectura pública; Client Components se reservan para interacción real. Mutaciones pasan por Server Actions o Route Handlers delgados que autorizan, validan y llaman casos de uso. Supabase aporta PostgreSQL/Auth/Storage, pero el dominio no depende de sus tipos de transporte.

### Capas

1. **Presentación:** rutas, layouts, componentes semánticos y CSS Modules.
2. **Aplicación:** casos de uso (`CreateProject`, `SubmitForReview`, `PublishContent`, `TrashContent`, `RestoreContent`, `RenderDocument`) y autorización.
3. **Dominio:** entidades, esquemas Zod, transiciones, políticas y puertos (`ContentRepository`, `AssetStore`, `EditorialAssistant`, `DocumentRenderer`, `AuditLog`).
4. **Infraestructura:** adaptadores Supabase, Groq, almacenamiento, cola/trabajos y motor PDF.

La invalidación de caché ocurre después de una transacción exitosa. Las operaciones compuestas sensibles viven en funciones PostgreSQL o servicios transaccionales. Los trabajos de derivados, PDF y purga son idempotentes y observables.

## Estructura propuesta del repositorio

```text
/
├── AGENTS.md
├── docs/
│   ├── decisions/                 # ADRs
│   ├── phase-0-approval.md
│   ├── performance-budgets.md
│   ├── product-brief.md
│   ├── information-architecture.md
│   ├── data-model.md
│   ├── assistant-boundaries.md
│   ├── art-direction.md
│   └── implementation-plan.md
├── src/
│   ├── app/
│   │   ├── (public)/              # lectura pública
│   │   ├── (admin)/admin/         # autenticada
│   │   └── api/                   # webhooks/handlers imprescindibles
│   ├── application/               # casos de uso y DTOs
│   ├── domain/                    # Zod, reglas, puertos, sin framework
│   ├── infrastructure/
│   │   ├── supabase/
│   │   ├── assistant/
│   │   └── documents/
│   ├── components/                # primitives y composiciones compartidas
│   ├── styles/
│   └── test/
├── supabase/
│   ├── migrations/
│   ├── seed.sql                   # solo DEMO rotulado
│   └── tests/                     # RLS y funciones
├── templates/                     # plantillas PDF versionadas
├── public/                        # solo activos publicables
└── tests/                         # e2e y fixtures DEMO
```

Se empieza como un solo paquete para evitar complejidad prematura. Si plantillas, dominio o workers necesitan despliegue independiente, se migra a workspace mediante ADR.

## Estrategia de PDF determinista

1. Seleccionar una revisión concreta, no la fila mutable “actual”.
2. Construir un `DocumentData` específico (proyecto/modelo), resolver relaciones y activos, y validarlo con Zod.
3. Serializar canónicamente (orden estable, fechas/decimales/locale explícitos) y calcular `data_hash`.
4. Renderizar con plantilla versionada, CSS local, fuentes fijadas por archivo/checksum y activos inmutables. Sin recursos de red ni código aportado por usuarios.
5. Ejecutar un motor y versión fijados en contenedor (propuesta a evaluar: HTML/CSS + Chromium/Playwright). Desactivar hora actual, animación y metadatos variables; fijar zona UTC, locale, tamaño y márgenes.
6. Normalizar metadatos del PDF o comparar salida visual/estructura si Chromium no garantiza bytes idénticos.
7. Guardar resultado, checksum, versión de plantilla/motor y revisión en `document_renders`. Reutilizar si la clave de render coincide.
8. Probar esquemas, snapshots del modelo de documento, extracción textual, número de páginas y regresión visual con tolerancia documentada.

La IA solo puede proponer campos del `DocumentData`; nunca entrega HTML, CSS, comandos o archivos ejecutables. Decisión a confirmar mediante spike: Playwright frente a un motor declarativo como React-pdf, priorizando fidelidad tipográfica, accesibilidad del PDF, determinismo y operación en hosting.

## Fases pequeñas y verificables

### Fase 0 — Confirmación de producto (cerrada)

- Revisar estos documentos, resolver decisiones críticas y aprobar dirección artística.
- Entregar inventario de contenido/activos y clasificación público/privado.
- **Salida:** decisiones registradas, alcance v1 y criterios de éxito aprobados. No hay UI final.

### Fase 1 — Base reproducible (implementación preparada; verificación bloqueada)

- Inicializar Next.js/TypeScript estricto, lint/formato, CSS Modules, Vitest y Playwright.
- Configurar entornos y clientes Supabase server/browser sin secretos expuestos.
- Añadir CI con lint, tipos, unitarias y build; página técnica mínima, no diseño final.
- **Pruebas:** configuración, variables Zod, smoke test y verificación de bundle.
- **Salida:** clone-to-green documentado. Véanse `README.md`, ADR 0004 y la CI. No requiere secretos ni proyecto Supabase activo. El cierre queda pendiente de generar el lockfile y ejecutar toda la matriz tras recuperar acceso al registro npm; el diagnóstico vigente está en `docs/phase-1-blocker.md`.

### Fase 2 — Datos, Auth y RLS

- Migraciones para perfiles, entidades núcleo, relaciones, assets y auditoría.
- Roles `owner/editor`, RLS deny-by-default, seed `DEMO` y tipos/esquemas.
- **Pruebas:** migración limpia, constraints, matrices RLS anónimo/editor/owner y secretos ausentes del cliente.
- **Salida:** CRUD de repositorio probado sin interfaz completa.

### Fase 3 — Flujo editorial manual

- Casos de uso para borrador, revisión, preview y publicación con auditoría.
- Formularios estructurados accesibles y relaciones; previsualización autenticada.
- **Pruebas:** transiciones válidas/inválidas, concurrencia optimista, e2e crear→revisar→publicar.
- **Salida:** un tipo de contenido vertical (proyecto) funciona de extremo a extremo.

### Fase 4 — Papelera y seguridad operativa

- Borrado lógico, restauración a borrador, análisis de dependencias, retención y purga de `owner`.
- Trabajo idempotente para activos y registro append-only.
- **Pruebas:** no cascada, restauración conserva relaciones, editor no purga y recuperación ante fallo parcial.
- **Salida:** ejercicio documentado de borrado/restauración/purga.

### Fase 5 — Dirección pública y contenido completo

- Validar storyboard con contenido real; implementar composiciones propias mobile-first.
- Incorporar áreas, modelos, publicaciones, instituciones y resultados gradualmente.
- SEO/JSON-LD, imágenes/fuentes optimizadas, estados vacíos y contacto aprobado.
- **Pruebas:** accesibilidad automatizada/manual, teclado, reduced motion, visuales y presupuestos Web Vitals/bundle.
- **Salida:** versión pública candidata sin dependencia de IA.

### Fase 6 — PDF controlado

- Spike de motores, ADR, plantillas v1 para un tipo y pipeline basado en revisión.
- Checksums, almacenamiento, caché e interfaz manual de regeneración.
- **Pruebas:** fixtures, extracción de texto, regresión visual, ausencia de red y render repetido.
- **Salida:** ficha reproducible aprobada antes de sumar otra plantilla.

### Fase 7 — Asistente editorial

- Puerto neutral, adaptador Groq server-only, tareas acotadas y validación Zod.
- Comparación/aceptación humana, faltantes/procedencia, límites, observabilidad y fallback manual.
- **Pruebas:** proveedor simulado, respuestas inválidas, alucinación en corpus de evaluación, timeout y no-publicación.
- **Salida:** una tarea cumple umbrales acordados; apagar Groq no rompe el flujo.

### Fase 8 — Operación y endurecimiento

- Backups y simulacro de restauración, alertas, privacidad/retención, rate limits y runbooks.
- Revisión de RLS, dependencias, rendimiento y accesibilidad por tercero o segunda persona.
- **Salida:** checklist de lanzamiento, rollback y responsables aprobados.

## Decisiones que bloquean implementación posterior

- Aprobar taxonomía y estrategia de versiones; español sin traducción ya quedó resuelto para V1.
- Publicación/archivo por `owner` y papelera de 30 días quedaron resueltos; falta concretar backups y reautenticación de purga.
- Contacto sin formulario y ausencia de analítica quedaron resueltos; faltan requisitos legales finales.
- Confirmar despliegue, región, backups y presupuesto.
- Aportar activos con derechos y contenido inicial verificable.
- Aprobar motor PDF tras spike y política de accesibilidad documental.
- Aprobar tratamiento de datos por IA antes de activar Groq.

La Fase 0 fue aprobada en `docs/phase-0-approval.md` y autorizó exclusivamente Fase 1. No se comenzará Fase 2 sin una nueva revisión explícita.
