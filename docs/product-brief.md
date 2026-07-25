# Product brief

## Propósito

La plataforma será la representación pública y la herramienta editorial privada de una sola trayectoria científica en opto-mecatrónica, procesamiento de imágenes e inteligencia artificial. Debe hacer comprensibles las relaciones entre preguntas, proyectos, modelos, publicaciones, instituciones y resultados sin convertirse en un currículum exhaustivo ni en un escaparate genérico de laboratorio.

En esta etapa solo se define el producto. No se desarrollan pantallas finales ni se incorporan datos reales no proporcionados.

## Usuarios y necesidades

| Usuario                   | Necesidad principal                 | Resultado esperado                                                   |
| ------------------------- | ----------------------------------- | -------------------------------------------------------------------- |
| Visitante científico      | Evaluar líneas, métodos y evidencia | Comprende el trabajo y llega a las fuentes originales                |
| Colaborador o institución | Detectar afinidad y contactar       | Encuentra proyectos, afiliaciones y un canal profesional verificable |
| Comunicador o estudiante  | Obtener una lectura gradual         | Accede a resúmenes claros sin perder precisión                       |
| `owner`                   | Gobernar el corpus y su publicación | Control total, auditoría, papelera y revisión previa                 |
| `editor`                  | Preparar y relacionar contenidos    | Flujo editorial seguro sin capacidad de purga o gestión de roles     |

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

## Supuestos y decisiones de alcance

Aprobados para V1:

- Habrá un único perfil científico público y español será el único idioma inicial.
- Las publicaciones se registrarán manualmente; DOI y enlaces externos serán opcionales cuando existan.
- El contacto usará correo o enlaces profesionales, sin formulario ni mensajes almacenados.
- Las previsualizaciones requerirán autenticación, sin enlaces compartibles.
- No habrá analítica, cookies de seguimiento ni métricas de popularidad.
- Todo fixture será `DEMO`; no se cargará información real sin autorización.

Aún por validar:

- Las instituciones pueden cambiar en el tiempo, por lo que afiliaciones y colaboraciones necesitan fechas y contexto.
- Un resultado relevante es una afirmación curada y respaldada, no una métrica aislada.
- Región, escala, presupuesto, backups y disponibilidad de Supabase requieren datos reales.

## Riesgos y mitigaciones

| Riesgo                                    | Impacto                                | Mitigación inicial                                                             |
| ----------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------ |
| IA inventa datos o altera matices         | Daño reputacional científico           | Salida estructurada, campos faltantes, fuentes, revisión y publicación humana  |
| Relaciones editoriales demasiado rígidas  | Contenido difícil de mantener          | Núcleo tipado y relaciones extensibles con casos de uso probados               |
| Exposición por RLS o URL de Storage       | Filtración de borradores               | Denegar por defecto, buckets separados, URLs firmadas y pruebas de políticas   |
| Borrado accidental o en cascada           | Pérdida de corpus                      | Papelera, dependencias, ventana de retención, confirmación reforzada y backups |
| Diseño espectacular pero ilegible         | Pérdida de comprensión y accesibilidad | Dirección editorial, lectura sin movimiento y presupuestos de rendimiento      |
| PDF difiere de la web                     | Inconsistencia pública                 | Misma instantánea validada, plantilla/versiones y pruebas visuales             |
| Dependencia de Groq o un modelo           | Bloqueo operativo                      | Puerto neutral, adaptador sustituible, límites y edición manual                |
| Derechos insuficientes sobre imágenes/PDF | Riesgo legal                           | Metadatos de licencia, crédito y visibilidad antes de publicar                 |

## Indicadores de éxito

- El visitante encuentra una línea de investigación, evidencia asociada y contacto sin depender de búsqueda interna.
- Todo contenido publicado pasó por una transición humana auditable.
- Las pruebas impiden lectura anónima de borradores y purga por `editor`.
- Un contenido enviado a papelera puede restaurarse conservando relaciones.
- Un PDF regenerado con los mismos datos, plantilla, fuentes y motor produce el mismo resultado binario o, si el motor impide identidad binaria, la misma representación visual y semántica bajo tolerancias fijadas.
- El flujo manual funciona con el proveedor de IA desactivado.

## Registro de decisiones

Resueltas en Fase 0: español sin traducción en V1; perfil único; publicaciones manuales; contacto sin formulario; previsualización autenticada; papelera de 30 días; primer PDF futuro como ficha de investigación; ausencia de analítica; nombre técnico Picewb; contenido real y activos bloqueados hasta autorización. Véanse los ADR 0001–0003.

Permanecen abiertas:

1. Nombre público, tono editorial e identidad definitiva.
2. Taxonomía real de áreas y diferencia editorial entre “resultado”, “hito” y “contribución”.
3. Delimitación campo por campo de lo público/interno, además de las categorías siempre privadas ya aprobadas.
4. Requisitos legales restantes: privacidad, licencias, consentimiento y retenciones.
5. Política de backups/restauración más allá de los 30 días de papelera.
6. Región, presupuesto, volumen y disponibilidad de Supabase.
7. Requisitos de firma/DOI y motor/accesibilidad del PDF futuro.
8. Inventario fotográfico, derechos, créditos y textos alternativos.
