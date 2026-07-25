# Arquitectura de información y flujos

## Mapa público propuesto

- **Inicio editorial:** tesis de trabajo, líneas activas y una entrada contextual a evidencia reciente.
- **Investigación:** panorama de áreas; cada área articula preguntas, métodos, proyectos y resultados.
- **Proyectos:** índice filtrable con moderación; detalle con problema, enfoque, periodo, participantes, resultados, recursos y publicaciones relacionadas.
- **Modelos:** índice y ficha técnica con propósito, versión, entrada/salida, evaluación, limitaciones, uso previsto y relaciones.
- **Publicaciones:** bibliografía navegable por año/tipo/área y enlaces a fuente autorizada.
- **Instituciones:** afiliaciones y colaboraciones contextualizadas temporalmente, no una colección de logos.
- **Resultados:** narrativa curada de contribuciones respaldadas por fuentes.
- **Contacto:** canales profesionales, expectativa de respuesta y aviso de privacidad.

Las entidades se enlazan entre sí. No se duplicará una publicación dentro del texto de cada proyecto; se representa una relación y cada vista decide cómo presentarla.

## Recorrido público principal

1. El visitante recibe una declaración breve y verificable del campo de trabajo.
2. Elige una línea de investigación desde una composición temática, no desde un mosaico uniforme.
3. Sigue una pregunta hacia proyectos y observa métodos/resultados en contexto.
4. Profundiza en un modelo o publicación y consulta fuente, versión y limitaciones.
5. Regresa mediante relaciones (“parte de”, “deriva de”, “validado en”) o contacta con contexto.

Recorridos alternativos: publicación → proyecto → área; institución → colaboración → resultado; modelo → evaluación/publicación → contacto.

## Navegación y encontrabilidad

- Navegación global breve y estable; breadcrumbs en niveles de detalle.
- URLs legibles y estables (`/proyectos/[slug]`, `/modelos/[slug]`). Los cambios de slug crean redirecciones.
- Búsqueda global se pospone hasta que el corpus justifique su coste; los índices admiten filtros accesibles mediante URL.
- Metadatos sociales y JSON-LD solo se construyen desde contenido publicado y validado.
- Estados vacíos honestos: nunca rellenar huecos con datos inventados.

## Mapa administrativo

- **Cola editorial:** contenidos propios/relevantes por estado y elementos que requieren revisión.
- **Contenido:** índices separados por tipo con filtros, selección y acciones seguras.
- **Editor:** formulario estructurado, relaciones, medios, validación, historial y previsualización.
- **Biblioteca:** activos, derechos, crédito, texto alternativo, uso y dependencias.
- **Papelera:** fecha/actor, dependencias, restauración y purga solo para `owner`.
- **Actividad:** registro consultable de acciones importantes.
- **Configuración (`owner`):** perfil, miembros/roles, taxonomías controladas e integraciones.

El área administrativa puede usar tablas y formularios cuando son la representación adecuada, pero no adoptará un dashboard genérico como lenguaje completo.

## Flujo editorial manual

1. Crear entidad en `draft` con autor y versión inicial.
2. Completar campos; Zod muestra errores por campo y advertencias no bloqueantes.
3. Relacionar entidades existentes o crear un borrador relacionado sin abandonar el contexto.
4. Guardar revisiones explícitas; carga de medios separada del guardado editorial.
5. Abrir previsualización autenticada con la misma composición pública y una marca visible de estado.
6. Enviar a `review`; resolver campos obligatorios, derechos y dependencias.
7. Un humano autorizado publica. Se fija `published_at`, se invalida caché y se audita.
8. Una edición posterior crea borrador/revisión sin sustituir silenciosamente la versión pública (decisión técnica a confirmar en fase de contenido).
9. Archivar retira el elemento de índices públicos conservándolo en administración; enviar a papelera activa borrado lógico.

## Flujo asistido futuro

1. El usuario elige una tarea acotada (por ejemplo, “borrador de ficha de proyecto”).
2. Aporta notas y selecciona fuentes/entidades existentes; se distingue evidencia de instrucciones.
3. El sistema redacta una solicitud con esquema y llama al puerto de IA en servidor.
4. La respuesta se valida, muestra procedencia, incertidumbres y campos faltantes.
5. El usuario compara, edita y acepta campos de forma explícita.
6. La aceptación crea o actualiza un `draft` y registra proveedor/modelo de forma operativa; nunca publica.
7. Ante fallo, se conserva la entrada y el formulario manual sigue disponible.

## Papelera, restauración y purga

- Enviar a papelera exige motivo opcional, confirma el objeto y muestra dependencias; establece estado `deleted`, `deleted_at` y `deleted_by` en una transacción.
- Las relaciones no se borran al enviar a papelera. La lectura pública excluye el objeto y no expone relaciones hacia él.
- Restaurar devuelve por defecto a `draft`, limpia campos de borrado, revalida slug/dependencias y registra auditoría. No republica automáticamente.
- Purgar requiere `owner`, reautenticación/confirmación textual, vencimiento de retención y un plan de dependencias (`bloquear`, `desvincular` o purgar conjunto explícito).
- Los activos físicos se eliminan después del commit de base de datos mediante trabajo idempotente; los fallos quedan reintentables.

## Matriz de transiciones y permisos

| Acción                        | `editor` | `owner` | Condición                                        |
| ----------------------------- | -------- | ------- | ------------------------------------------------ |
| Crear/editar `draft`          | Sí       | Sí      | Validación y alcance permitido                   |
| Enviar `draft` a `review`     | Sí       | Sí      | Campos mínimos completos                         |
| Devolver `review` a `draft`   | Sí       | Sí      | Acción auditada                                  |
| Publicar `review`             | No       | Sí      | Revisión humana, validación estricta             |
| Archivar `published`          | No       | Sí      | Acción auditada                                  |
| Enviar a papelera             | Sí       | Sí      | Dependencias visibles; no cascada implícita      |
| Restaurar como `draft`        | Sí       | Sí      | Revalidación completa                            |
| Purgar                        | No       | Sí      | Retención, dependencias y confirmación reforzada |
| Gestionar roles/integraciones | No       | Sí      | Auditoría obligatoria                            |

Decisión resuelta para el lanzamiento: publicación y archivo son exclusivos de `owner`. Cualquier delegación futura requerirá un ADR y nuevas pruebas de autorización. La previsualización de borradores exige autenticación y no admite enlaces públicos o firmados en V1.
