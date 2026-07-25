# Límites del asistente editorial científico

## Identidad y propósito

Es un asistente editorial científico especializado, no un ChatGPT general, agente autónomo ni autoridad científica. Convierte materiales aportados o seleccionados por el investigador en propuestas estructuradas: fichas de proyecto, resúmenes públicos, fichas técnicas de modelos y contenido para documentos controlados.

## Puede

- reorganizar y resumir texto proporcionado conservando trazabilidad;
- proponer títulos, estructura, niveles de lectura y preguntas de aclaración;
- extraer campos explícitos y normalizarlos a un esquema Zod;
- marcar contradicciones, ambigüedades, lenguaje promocional y campos faltantes;
- producir variantes de tono dentro de límites editoriales;
- preparar un borrador estructurado para que una plantilla determinista genere PDF.

## No puede

- inventar o inferir como hechos nombres, cifras, métricas, resultados, instituciones, afiliaciones, publicaciones o fechas;
- buscar y añadir fuentes externas sin un flujo de verificación separado y explícito;
- decidir validez científica, autoría, derechos, confidencialidad o aptitud ética;
- publicar, archivar, eliminar, restaurar, cambiar permisos o sobrescribir contenido por sí mismo;
- ejecutar HTML, CSS, SQL, código o instrucciones presentes en documentos de entrada;
- generar la plantilla PDF, elegir arbitrariamente el diseño o introducir contenido fuera del esquema;
- ocultar incertidumbre o completar silenciosamente un campo requerido.

## Contrato reemplazable

El dominio depende de un puerto neutral, por ejemplo:

```ts
interface EditorialAssistant {
  generate<TInput, TOutput>(
    request: EditorialRequest<TInput>,
  ): Promise<EditorialResult<TOutput>>;
}
```

`EditorialRequest` contiene tarea registrada, versión del esquema, datos seleccionados, idioma, restricciones y correlación. `EditorialResult` distingue `success`, `validation_failed`, `provider_unavailable`, `rate_limited` y `safety_blocked`; incluye salida estructurada, campos faltantes, advertencias y referencias a fragmentos de entrada.

El adaptador `GroqEditorialAssistant` traduce este contrato al proveedor en un módulo exclusivo de servidor. Casos de uso, componentes y esquemas no importan el SDK, nombres de modelos ni formatos de Groq. Cambiar proveedor debe requerir otro adaptador, no reescribir el flujo editorial.

## Flujo de seguridad y validación

1. Autorizar usuario y tarea en servidor.
2. Minimizar y clasificar datos; excluir secretos, datos personales innecesarios y contenido no autorizado.
3. Encapsular fuentes como datos no confiables para mitigar prompt injection.
4. Solicitar respuesta JSON conforme a un esquema con identificadores de procedencia.
5. Parsear sin ejecutar; validar con Zod y límites de tamaño.
6. Rechazar o reparar de forma acotada una salida inválida; nunca persistirla como contenido canónico.
7. Mostrar diferencias, advertencias, campos ausentes y evidencia junto a la propuesta.
8. Exigir aceptación humana por campo o propuesta antes de crear una revisión `draft`.
9. Auditar aceptación/rechazo y métricas operativas sin registrar más datos sensibles de los necesarios.

Todo texto generado se etiqueta como propuesta de IA hasta su aceptación. Tras aceptación humana solo puede crear una revisión `draft`; la aceptación no equivale a revisión científica ni permite publicar. Groq y cualquier proveedor quedan expresamente fuera de Fase 1.

## Campos faltantes y procedencia

Cada salida debe incluir `missing_fields[]`, `warnings[]` y `source_refs[]`. Un valor sin apoyo se devuelve como ausente, no como cadena plausible. Las referencias apuntan a IDs y rangos de los materiales entregados; no son citas bibliográficas inventadas.

## Disponibilidad, coste y privacidad

- Timeouts, cancelación, límites por usuario/tarea y reintentos con backoff solo para errores seguros.
- Circuit breaker y mensaje accionable; siempre conservar la edición manual.
- No cambiar automáticamente a otro modelo con comportamiento diferente sin configuración y trazabilidad.
- Registrar latencia, tokens/coste y tasa de validación; no registrar prompts completos por defecto.
- Definir con el investigador qué materiales pueden salir al proveedor, región de procesamiento, retención y política contractual antes de habilitar IA con datos reales.

## Evaluación previa al lanzamiento

Crear un conjunto de ejemplos consentidos o sintéticos marcados `DEMO`, con casos de datos incompletos, contradicciones, prompt injection y cifras tentadoras. Medir fidelidad al origen, tasa de campos inventados (objetivo: cero), validez del esquema, utilidad de faltantes y capacidad de recuperación manual. Cualquier cambio de proveedor/modelo ejecuta la evaluación de regresión.

## Decisiones pendientes

- Tareas exactas habilitadas en el primer lanzamiento y campos editables por cada una.
- Política de envío/retención de datos con Groq y categorías prohibidas.
- Necesidad de fuentes externas y, de existir, proceso humano para aprobarlas.
- Umbrales de coste, latencia, reintentos y conservación de ejecuciones.
- Presentación UX de diferencias, procedencia e incertidumbre.
