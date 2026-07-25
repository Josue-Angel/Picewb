# Reglas permanentes del proyecto

Este repositorio contiene una plataforma científica personal. Estas reglas se aplican a todo el árbol salvo que un `AGENTS.md` más específico indique lo contrario.

## Alcance y producto

- No inventar datos del investigador. Identificar explícitamente todo dato de muestra como `DEMO` y evitar que llegue a producción por accidente.
- Mantener el contenido científico separado de su presentación. Las vistas consumen datos estructurados; no guardar HTML generado por un editor o por IA como fuente canónica.
- No convertir el producto en una biografía exhaustiva, una plantilla SaaS o un sitio genérico de laboratorio.
- Antes de implementar una nueva fase, comprobar que sus criterios de salida en `docs/implementation-plan.md` se cumplieron y que la fase fue aprobada.

## Tecnología y arquitectura

- Usar Next.js App Router y TypeScript en modo estricto, Supabase (PostgreSQL, Auth y Storage) y Zod en todos los límites de confianza.
- Mantener las operaciones de dominio y los adaptadores de infraestructura fuera de componentes React. Las dependencias apuntan hacia el dominio, no hacia Supabase, Groq o el renderizador de PDF.
- Acceder a secretos y claves de servicio únicamente en módulos `server-only`, Route Handlers, Server Actions o trabajos de servidor. Nunca usar prefijos públicos para secretos.
- La IA debe consumirse mediante la interfaz reemplazable definida en `docs/assistant-boundaries.md`; ningún caso de uso de negocio debe importar el SDK de Groq.
- Los PDFs se renderizan con plantillas versionadas y datos validados. La IA nunca produce HTML/CSS ejecutable ni controla la plantilla.
- No instalar Lenis sin una decisión registrada y evidencia de una necesidad. Usar CSS moderno y CSS Modules; reservar GSAP para secuencias narrativas y Motion para microinteracciones justificadas.

## Datos, seguridad y administración

- Aplicar RLS a toda tabla expuesta por Supabase. Denegar por defecto; la lectura anónima se limita a registros `published` y no eliminados.
- Los roles iniciales son `owner` y `editor`. Las comprobaciones de autorización se hacen en servidor y base de datos, no solo en la interfaz.
- Usar exclusivamente los estados `draft`, `review`, `published`, `archived` y `deleted`. Toda publicación requiere acción humana; un resultado de IA nunca cambia el estado automáticamente.
- Implementar borrado lógico, papelera, restauración y verificación de dependencias antes del borrado definitivo. Solo `owner` puede purgar.
- Registrar en auditoría publicaciones, archivados, envíos a papelera, restauraciones, purgas, cambios de rol y acciones editoriales de IA aceptadas.
- Las migraciones son incrementales, revisables y reversibles cuando sea razonable. No editar una migración ya aplicada.

## Calidad, accesibilidad y rendimiento

- Escribir primero el esquema Zod y pruebas del comportamiento crítico de cada caso de uso. Añadir pruebas de RLS/integración para permisos y transiciones de estado.
- Usar HTML semántico, navegación por teclado, foco visible, contraste suficiente y nombres accesibles. Respetar `prefers-reduced-motion` y ofrecer una experiencia completa sin animación.
- Diseñar mobile-first. Optimizar imágenes con formatos/tamaños adecuados y fuentes con subconjuntos, `next/font` y presupuestos de peso.
- No envolver contenido en tarjetas o rectángulos por hábito, ni usar glassmorphism, degradados tecnológicos dominantes, iconos innecesarios, emojis o composiciones repetitivas.
- Cada sección pública necesita una composición editorial propia guiada por `docs/art-direction.md`; fotografía, tipografía, ritmo y evidencia científica tienen prioridad.

## Cambios y documentación

- Mantener sincronizados esquemas, migraciones, tipos, validadores y documentación.
- Ejecutar como mínimo formato, lint, comprobación de tipos y pruebas pertinentes antes de cerrar una fase.
- Registrar decisiones arquitectónicas significativas en `docs/decisions/` mediante ADR breves (contexto, decisión, consecuencias y estado).
- La Fase 0 está aprobada y autoriza únicamente la base reproducible de Fase 1. No desarrollar pantallas finales ni comenzar Fase 2 hasta una nueva revisión explícita.
