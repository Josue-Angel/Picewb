# Dirección artística y recorrido visual

## Concepto: cuaderno óptico de evidencia

La dirección combina la precisión de una lámina científica con el ritmo material de un cuaderno de investigación. No imita una interfaz de instrumento ni recurre a clichés futuristas. La óptica aparece mediante encuadre, escala, foco, detalle y secuencia; la mecatrónica mediante relaciones y ensamblaje; la IA mediante modelos y evidencia, no mediante brillos o cerebros abstractos.

Esta propuesta debe validarse con materiales reales y referencias autorizadas antes de construir componentes finales. Los activos reales quedan pendientes de inventario, permisos, créditos y textos alternativos; no se diseñará todavía la mascota definitiva ni se usarán imágenes generadas como identidad oficial.

## Lenguaje visual

- **Tipografía:** una sans legible para navegación/cuerpo y una serif editorial o familia científica para títulos y citas. Cifras tabulares solo donde aporten comparación. Cargar subconjuntos con `next/font`, pocas variantes y fallback estable.
- **Color:** papel cálido o fondo mineral, tinta de alto contraste y uno o dos acentos derivados de materiales/fotografía real. Sin degradado tecnológico dominante, transparencias vítreas ni color como único portador de estado.
- **Fotografía:** instrumentos, superficies, procesos, muestras y contexto humano con crédito/derechos. Evitar stock de “IA”. Los recortes responden al argumento de cada sección.
- **Gráfica científica:** pies de figura, numeración, escalas y anotaciones solo si representan información real. Ninguna retícula decorativa debe fingir datos.
- **Espacio y ritmo:** alternar densidad técnica con pausas amplias; líneas, sangrías y alineaciones relacionan elementos sin encerrarlos sistemáticamente.

## Recorrido por composiciones

1. **Inicio — umbral de enfoque.** Una afirmación editorial breve se acompaña de un detalle fotográfico o figura real; el siguiente plano descubre las líneas como preguntas, no como tarjetas.
2. **Investigación — mapa de preguntas.** Índice tipográfico con conexiones explícitas hacia métodos y proyectos. La jerarquía puede variar por actividad o relevancia curada, nunca por métricas inventadas.
3. **Proyecto — secuencia de experimento.** Problema, dispositivo/proceso, evidencia y límites avanzan como capítulos. Figuras con pies ocupan el espacio que exija su lectura.
4. **Modelo — ficha de precisión.** Estructura más técnica: versión, uso previsto, entradas/salidas, evaluación y limitaciones; tablas solo cuando mejoren comparación.
5. **Publicaciones — columna bibliográfica.** Ritmo compacto por año con tipografía y sangría; filtros discretos, sin rejilla de tarjetas repetidas.
6. **Instituciones — cronología situada.** Afiliaciones y colaboraciones se ordenan en tiempo/contexto; logos son secundarios y solo con permiso.
7. **Resultados — atlas de evidencia.** Cada resultado cambia de escala según su material de respaldo; declaración y fuente permanecen juntas.
8. **Contacto — cierre sobrio.** Texto directo, correo o enlaces profesionales; V1 no tendrá formulario.

## Movimiento

- CSS cubre estados simples. Motion se limita a feedback de controles, reordenamientos y transiciones pequeñas que aclaren causalidad.
- GSAP solo se considerará para una secuencia narrativa concreta (por ejemplo, recorrer capas de un sistema opto-mecatrónico) después de demostrar que una composición estática no comunica igual.
- No instalar Lenis inicialmente. El scroll nativo es la referencia.
- Con `prefers-reduced-motion: reduce`, eliminar desplazamientos, paralaje y autoanimación; conservar jerarquía, contenido y controles. Pausar cualquier medio en movimiento y ofrecer control explícito.
- Evitar animaciones que retrasen lectura, oculten contenido o dependan de precisión gestual.

## Accesibilidad y respuesta

- Diseñar primero a 320–390 px sin reducir la experiencia a una pila indiferenciada.
- Orden DOM y lectura visual coinciden; encabezados mantienen jerarquía y enlaces describen destino.
- Foco visible, objetivos táctiles suficientes, contraste WCAG AA como mínimo y estados no dependientes solo de color.
- Figuras complejas requieren resumen, pie y, cuando corresponda, descripción extensa o tabla equivalente.
- Las imágenes usan `sizes`, dimensiones intrínsecas y formatos modernos; el detalle ampliado se solicita bajo demanda.

## Antipatrones explícitos

No usar plantilla SaaS, dashboard genérico en el sitio público, glassmorphism, degradados “tech”, iconos donde una palabra es más clara, emojis, carruseles automáticos, tarjetas uniformes universales ni alternancia perpetua texto-izquierda/imagen-derecha. Tampoco decorar con datos, óptica o ecuaciones ficticias.

## Entregables antes de componentes

1. Inventario de contenido y activos con derechos.
2. Tres moodboards contrastados basados en referencias autorizadas.
3. Pruebas tipográficas y paleta en contenido real o `DEMO` rotulado.
4. Storyboard mobile/desktop de los ocho momentos anteriores.
5. Prototipo de baja fidelidad, lectura sin movimiento y revisión accesible.
6. Presupuesto: fuentes, imágenes/LCP, JavaScript y animación.

## Decisiones pendientes

- Disponibilidad, calidad y derechos de fotografía/figuras.
- Personalidad verbal y balance entre lectura divulgativa y técnica.
- Familias tipográficas y presupuesto/licencia.
- Acento cromático derivado de la identidad real.
- Qué narrativa merece, si alguna, una secuencia GSAP.
