# Aprobación de Fase 0

- **Estado:** cerrada y aprobada
- **Fecha:** 2026-07-25

## Alcance aprobado de V1

V1 representa un único perfil científico en español mediante contenido estructurado, carga manual de publicaciones, contacto por correo/enlaces y un flujo editorial con `owner` y `editor`. Solo `owner` publicará o archivará. Se preservan los cinco estados acordados, papelera de 30 días, restauración a `draft`, previsualización autenticada y acceso anónimo exclusivamente a material publicado autorizado.

No incluye analítica de seguimiento, métricas de popularidad, formulario de contacto, traducción, importación bibliográfica, proveedor de IA activo, PDFs funcionales, identidad final ni datos reales todavía. Picewb es solo el nombre técnico.

## Decisiones cerradas

Las veinte decisiones aprobadas se agrupan en:

1. alcance, idioma, perfil, contacto, publicaciones, identidad y política `DEMO` (ADR 0001);
2. roles, publicación, archivo, retención, restauración, aceptación de IA y privacidad (ADR 0002);
3. límites de Supabase, IA, PDF, movimiento y fases (ADR 0003);
4. toolchain y configuración reproducible de Fase 1 (ADR 0004).

## Decisiones aplazadas

Permanecen abiertas: nombre/identidad y tono públicos; taxonomía científica; estrategia de revisiones publicadas; modelo futuro de traducciones; vocabularios y citación; requisitos legales finales; región, escala, presupuesto, backups y disponibilidad de Supabase; retenciones distintas de la ventana de papelera; inventario/licencias de activos; motor y accesibilidad PDF; tratamiento/proveedor/tareas de IA; tipografías, paleta y cualquier narrativa animada.

## Riesgos aceptados

Se acepta carga editorial manual, ausencia inicial de analítica, identidad provisional, falta de previsualización compartible y desactivación de Supabase sin variables en desarrollo. Se mitigan con documentación, validación, `DEMO` visible, límites server-only y pruebas. No se acepta exposición anónima de material interno ni publicación autónoma.

## Criterios para comenzar Fase 1

- Alcance y autoridad editorial aprobados.
- Privacidad y exclusiones de V1 explícitas.
- Integraciones posteriores separadas de la base.
- Toolchain y criterio clone-to-green acordados.
- Dirección artística conservada como guía, sin convertirla aún en interfaz final.

Estos criterios se cumplen. Fase 1 queda autorizada; Fase 2 requiere una nueva aprobación.
