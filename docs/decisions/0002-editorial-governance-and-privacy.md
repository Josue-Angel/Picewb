# ADR 0002: gobierno editorial, papelera y privacidad

- **Estado:** aceptada
- **Fecha:** 2026-07-25

## Contexto

Los permisos y el ciclo de vida debían quedar inequívocos antes de diseñar datos o administración.

## Decisión

Los roles iniciales son `owner` y `editor`. Solo `owner` publica y archiva en el lanzamiento. La papelera retiene inicialmente 30 días; restaurar siempre devuelve a `draft`. Una propuesta de IA solo podrá guardarse como `draft` tras aceptación humana.

Las previsualizaciones de borradores exigirán autenticación y no habrá enlaces públicos ni firmados. Datasets, datos científicos no publicados, prompts completos, documentos confidenciales y archivos internos nunca serán anónimos. Estas decisiones complementan el acceso público limitado a contenido `published` y no eliminado.

## Consecuencias

Las futuras políticas RLS y pruebas deben reflejar una denegación por defecto. El plazo de backups, la reautenticación para purga y la retención de auditoría/revisiones siguen pendientes; los 30 días solo definen elegibilidad para purga, no garantizan recuperación de backups.
