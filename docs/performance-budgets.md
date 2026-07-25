# Presupuestos iniciales de rendimiento

Son límites de diseño para V1, no mediciones de la página técnica. Se revisarán con contenido real y no justifican instalar herramientas adicionales en Fase 1.

| Recurso                                    | Presupuesto inicial                                                          | Regla operativa                                                                        |
| ------------------------------------------ | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| JavaScript propio en primera carga pública | ≤ 100 kB comprimidos por gzip, excluyendo runtime compartido de Next.js      | Preferir Server Components; justificar cada Client Component y dependencia             |
| Fuentes                                    | ≤ 120 kB transferidos, máximo dos familias y cuatro archivos                 | `next/font`, subconjuntos necesarios, sin descargar fuentes externas en runtime        |
| Imagen LCP                                 | ≤ 250 kB en viewport móvil; demás imágenes iniciales ≤ 500 kB combinadas     | tamaños responsivos, dimensiones intrínsecas, carga diferida fuera del primer viewport |
| Movimiento                                 | 0 kB de librerías en Fase 1; máximo una secuencia narrativa futura por vista | CSS primero, respetar reduced motion; GSAP/Motion solo mediante decisión justificada   |

Además, ninguna animación puede bloquear lectura o interacción. Cuando se implemente la superficie pública se automatizará un presupuesto de bundle y se fijarán objetivos Web Vitals con datos de laboratorio y campo.
