# Product brief

## Propósito

La plataforma será la representación pública y la herramienta editorial privada de una sola trayectoria científica en opto-mecatrónica, procesamiento de imágenes e inteligencia artificial. Debe hacer comprensibles las relaciones entre preguntas, proyectos, modelos, publicaciones, instituciones y resultados sin convertirse en un currículum exhaustivo ni en un escaparate genérico de laboratorio.

En esta etapa solo se define el producto. No se desarrollan pantallas finales ni se incorporan datos reales no proporcionados.

## Usuarios y necesidades

| Usuario | Necesidad principal | Resultado esperado |
| --- | --- | --- |
| Visitante científico | Evaluar líneas, métodos y evidencia | Comprende el trabajo y llega a las fuentes originales |
| Colaborador o institución | Detectar afinidad y contactar | Encuentra proyectos, afiliaciones y un canal profesional verificable |
| Comunicador o estudiante | Obtener una lectura gradual | Accede a resúmenes claros sin perder precisión |
| `owner` | Gobernar el corpus y su publicación | Control total, auditoría, papelera y revisión previa |
| `editor` | Preparar y relacionar contenidos | Flujo editorial seguro sin capacidad de purga o gestión de roles |

## Alcance inicial

Incluye:

- áreas de investigación, proyectos, modelos de IA, publicaciones, instituciones, resultados relevantes y contacto profesional;
- relaciones explícitas entre entidades y fuentes externas verificables;
- administración manual con borradores, revisión, publicación, archivo y papelera;
- historial de acciones relevantes y previsualización privada;
- almacenamiento de imágenes, documentos y adjuntos con metadatos y texto alternativo;
- contrato reemplazable para un futuro asistente editorial y canal de generación de PDF determinista.

Queda fuera inicialmente:

- red social, comentarios, métricas de popularidad y cuentas públicas;
- gestión integral de laboratorio, inventario o datasets científicos;
- traducción automática, chatbot general y publicación autónoma;
- maquetador visual libre, HTML arbitrario y generación libre de diseño por IA;
- importación bibliográfica automática hasta confirmar fuentes y estrategia de deduplicación.

## Principios del producto

1. **Evidencia antes que promoción.** Cada afirmación importante debería poder vincularse a una publicación, proyecto o fuente.
2. **Lectura progresiva.** Una síntesis pública conduce a detalle técnico sin simplificaciones engañosas.
3. **Humano responsable.** La persona revisa, corrige y publica; la IA propone.
4. **Contenido durable.** Los datos estructurados sirven a web, previsualización y PDF sin duplicación.
5. **Fallo seguro.** Si IA, animaciones o servicios secundarios fallan, la edición manual y la lectura pública continúan.

## Supuestos a validar

- Habrá un solo perfil científico público y pocos administradores.
- El idioma inicial será español; el modelo reserva traducciones, pero no se implementarán hasta decidir el flujo editorial.
- Las publicaciones enlazarán DOI u otra fuente; el sistema no alojará copias sin confirmar derechos.
- Las instituciones pueden cambiar en el tiempo, por lo que afiliaciones y colaboraciones necesitan fechas y contexto.
- Un resultado relevante es una afirmación curada y respaldada, no una métrica aislada.
- Supabase cubrirá la escala, residencia y necesidades de recuperación esperadas.
- La previsualización autenticada es suficiente; compartir borradores mediante enlaces firmados queda pendiente.

## Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación inicial |
| --- | --- | --- |
| IA inventa datos o altera matices | Daño reputacional científico | Salida estructurada, campos faltantes, fuentes, revisión y publicación humana |
| Relaciones editoriales demasiado rígidas | Contenido difícil de mantener | Núcleo tipado y relaciones extensibles con casos de uso probados |
| Exposición por RLS o URL de Storage | Filtración de borradores | Denegar por defecto, buckets separados, URLs firmadas y pruebas de políticas |
| Borrado accidental o en cascada | Pérdida de corpus | Papelera, dependencias, ventana de retención, confirmación reforzada y backups |
| Diseño espectacular pero ilegible | Pérdida de comprensión y accesibilidad | Dirección editorial, lectura sin movimiento y presupuestos de rendimiento |
| PDF difiere de la web | Inconsistencia pública | Misma instantánea validada, plantilla/versiones y pruebas visuales |
| Dependencia de Groq o un modelo | Bloqueo operativo | Puerto neutral, adaptador sustituible, límites y edición manual |
| Derechos insuficientes sobre imágenes/PDF | Riesgo legal | Metadatos de licencia, crédito y visibilidad antes de publicar |

## Indicadores de éxito

- El visitante encuentra una línea de investigación, evidencia asociada y contacto sin depender de búsqueda interna.
- Todo contenido publicado pasó por una transición humana auditable.
- Las pruebas impiden lectura anónima de borradores y purga por `editor`.
- Un contenido enviado a papelera puede restaurarse conservando relaciones.
- Un PDF regenerado con los mismos datos, plantilla, fuentes y motor produce el mismo resultado binario o, si el motor impide identidad binaria, la misma representación visual y semántica bajo tolerancias fijadas.
- El flujo manual funciona con el proveedor de IA desactivado.

## Decisiones que requieren confirmación

1. Nombre público, tono editorial, idiomas de lanzamiento y política de traducción.
2. Taxonomía real de áreas y diferencia editorial entre “resultado”, “hito” y “contribución”.
3. Qué campos y documentos pueden ser públicos y cuáles son solo internos.
4. Fuente canónica de publicaciones (manual, ORCID, Crossref u otra) y política de actualización.
5. Requisitos legales: privacidad, cookies/analítica, licencias, consentimiento de contacto y retención.
6. Necesidad de compartir previsualizaciones con personas sin cuenta.
7. Ventana de retención en papelera (propuesta: 30 días) y política de backups/restauración.
8. Región, presupuesto, volumen esperado y objetivos de disponibilidad de Supabase.
9. Formatos PDF iniciales (propuesta: ficha de proyecto y ficha técnica de modelo) y requisitos de firma/DOI.
10. Identidad fotográfica disponible, derechos de uso y accesibilidad de los materiales.
