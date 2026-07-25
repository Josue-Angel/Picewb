# Modelo de datos inicial

## Criterios

- UUID como claves primarias; `timestamptz` en UTC; nombres SQL en `snake_case`.
- Contenido científico estructurado y normalizado; JSONB solo para bloques con esquema/versionado o metadatos de proveedor.
- `created_at`, `updated_at`, `created_by` y `updated_by` en entidades editables.
- Restricciones y RLS en PostgreSQL además de validación Zod en aplicación.
- El estado editorial es un enum: `draft`, `review`, `published`, `archived`, `deleted`.

## Entidades de identidad y gobierno

### `profiles`

Extiende `auth.users`: `user_id`, `display_name`, `role` (`owner|editor`), `is_active`, timestamps. No contiene secretos.

### `audit_events`

Registro append-only: `id`, `actor_id`, `action`, `entity_type`, `entity_id`, `request_id`, `before_summary`, `after_summary`, `metadata`, `created_at`. No almacenar prompts o contenido sensible completo sin política explícita.

### `content_revisions`

Instantáneas: `id`, `entity_type`, `entity_id`, `revision_no`, `payload` JSONB validado y versionado, `created_by`, `created_at`, `source` (`manual|assistant|import`). Permite comparar/restaurar una revisión como nuevo borrador; no sustituye backups.

## Entidades científicas

Todas incorporan campos editoriales comunes mediante columnas reales: `id`, `status`, `slug`, `title`, `summary`, `body_blocks`, SEO opcional, fechas de publicación/archivo/borrado y actores correspondientes.

| Tabla            | Campos específicos iniciales                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `research_areas` | `short_title`, `questions`, `methods`, `sort_order`                                                                            |
| `projects`       | `subtitle`, `started_on`, `ended_on`, `ongoing`, `problem`, `approach`, `limitations`                                          |
| `ai_models`      | `version_label`, `purpose`, `input_spec`, `output_spec`, `intended_use`, `limitations`, `evaluation_summary`, `repository_url` |
| `publications`   | `citation_title`, `abstract`, `publication_type`, `published_on`, `doi`, `venue`, `external_url`, `citation_data`              |
| `institutions`   | `name`, `short_name`, `website_url`, `location`, `description`                                                                 |
| `results`        | `statement`, `evidence_notes`, `result_date`, `result_type`                                                                    |

`body_blocks` admite solo una unión discriminada y versionada (por ejemplo: párrafo, encabezado, cita corta, figura, lista y llamada técnica). No admite HTML o scripts arbitrarios.

## Relaciones

- `project_research_areas(project_id, research_area_id, is_primary, sort_order)`.
- `project_publications(project_id, publication_id, relation_type)`.
- `project_models(project_id, model_id, relation_type)`.
- `project_institutions(project_id, institution_id, relationship_label, started_on, ended_on)`.
- `project_results(project_id, result_id, sort_order)`.
- `model_publications(model_id, publication_id, relation_type)` para documentación/evaluación.
- `result_evidence(result_id, publication_id, evidence_url, note)` con al menos publicación o URL según restricción.
- `publication_authors(publication_id, author_id, position, is_corresponding)` y `authors` permiten una cita correcta sin tratar a toda autoría como usuario.

Las tablas puente usan claves únicas compuestas, timestamps y, cuando proceda, metadatos temporales. Las relaciones no deben apuntar a entidades purgadas.

## Afiliación del perfil

`profile_affiliations(id, institution_id, role_title, started_on, ended_on, description, status)` representa afiliaciones en el tiempo. El perfil científico público único se configura en sitio, no se asume que sea una fila de `profiles` autenticados.

## Medios y adjuntos

### `assets`

`id`, `bucket`, `object_path`, `media_type`, `mime_type`, `byte_size`, `width`, `height`, `checksum`, `alt_text`, `caption`, `credit`, `license`, `rights_status`, `status`, auditoría y borrado lógico.

### `asset_usages`

`asset_id`, `entity_type`, `entity_id`, `role` (`hero|figure|attachment|thumbnail`), `sort_order`. Antes de purgar un activo se cuentan usos no eliminados.

Buckets propuestos: privado/originales y público/derivados publicados. No se hace público un original por conveniencia; la promoción copia una variante optimizada y auditable.

## Contacto y configuración

- `contact_channels`: etiqueta, valor o URL, visibilidad, orden y estado; V1 usa únicamente correo o enlaces profesionales.
- `site_settings`: claves tipadas y versionadas para identidad editorial, navegación y metadatos. No usarla como cajón JSON genérico ni para secretos.
- `contact_submissions` queda explícitamente fuera de V1; cualquier formulario futuro requerirá ADR, base legal, cifrado/retención, rate limiting y protección antiabuso.

## Asistencia editorial y PDF

- `assistant_runs`: tarea, esquema/versión, referencias de entrada, estado, proveedor/modelo (observabilidad), salida validada, campos faltantes, uso y actor. La salida queda privada y no canónica hasta aceptación.
- `assistant_acceptances`: run, entidad/campo de destino, revisión creada, actor y fecha.
- `document_renders`: `entity_type`, `entity_id`, `revision_id`, `template_key`, `template_version`, `locale`, `data_hash`, `renderer_version`, `asset_id`, estado y timestamps.

No guardar claves del proveedor ni razonamiento interno del modelo.

## Estados e invariantes

- `published` exige `published_at`, slug único público, campos obligatorios, derechos de activos resueltos y al menos una fuente cuando el tipo lo requiera.
- `deleted` exige `deleted_at` y `deleted_by`; cualquier otro estado los mantiene nulos.
- Restaurar siempre conduce a `draft`; publicar requiere pasar por `review` y solo `owner` puede publicar o archivar en V1.
- El estado `deleted` es elegible para purga tras 30 días, sujeto a dependencias, confirmación y política de backups.
- Las publicaciones se capturan manualmente; `doi` y `external_url` son opcionales cuando existan.
- `archived` no aparece públicamente salvo que el producto decida una colección histórica explícita.
- Borrado lógico no usa `ON DELETE CASCADE`. La purga se ejecuta en un servicio transaccional que verifica dependencias y deja auditoría/tombstone según política.
- Slugs se reservan o se redirigen mediante `slug_redirects(entity_type, entity_id, old_slug, new_slug)`.

## Políticas RLS mínimas

1. Anónimo/usuario público: `SELECT` solo sobre vistas públicas que filtran `status = 'published'`, fechas y campos permitidos.
2. `editor`: lectura administrativa y mutación de contenido no purgado; sin gestión de perfiles/roles, purga ni secretos.
3. `owner`: administración total por funciones controladas; la service role no se usa en el navegador.
4. Auditoría: inserción solo a través de funciones/casos de uso autorizados; actualización y borrado bloqueados.
5. Storage: lectura pública únicamente de derivados publicados; originales mediante URL firmada y autorización.

## Validación compartida

`packages/domain` (o `src/domain` mientras sea una sola app) contendrá esquemas Zod por entidad, comandos y respuestas. Se derivan tipos TypeScript de Zod, pero las restricciones críticas también viven en SQL. Los esquemas distinguen `DraftInput` flexible, `ReviewInput` completo y `PublishedSnapshot` estricto.

## Decisiones abiertas

- Estrategia de versiones publicadas: instantánea separada recomendada frente a edición directa de fila.
- Modelo multilingüe futuro: V1 será únicamente en español y no tendrá traducción automática.
- Vocabulario controlado de tipos de relación, publicación y resultado.
- Política de autoría y formato de citas; la captura manual ya fue aprobada como fuente de V1.
- Retención de revisiones, auditoría, ejecuciones de IA y archivos purgados.
