import type { Institution, Model, Publication, Research } from "./types";

export const demoNotice =
  "Contenido DEMO — pendiente de información real autorizada";
export const researchAreas = [
  {
    code: "01",
    name: "Opto-mecatrónica",
    note: "Relación demostrativa entre sistemas ópticos, mecánica y control.",
  },
  {
    code: "02",
    name: "Procesamiento de imágenes",
    note: "Métodos de ejemplo para convertir observaciones en información interpretable.",
  },
  {
    code: "03",
    name: "Inteligencia artificial",
    note: "Modelos demostrativos vinculados a preguntas y límites explícitos.",
  },
];
export const researches: Research[] = [
  {
    slug: "sistema-optico-demostrativo",
    title: "Investigación demostrativa de un sistema óptico",
    area: "Opto-mecatrónica",
    status: "DEMO · en revisión",
    period: "Periodo por confirmar",
    summary:
      "Ejemplo editorial de cómo documentar una pregunta de investigación sin atribuir resultados reales.",
    problem: "La descripción del problema real aún no ha sido proporcionada.",
    objective:
      "Demostrar la estructura de una ficha de investigación trazable.",
    methodology: [
      "Delimitar la pregunta",
      "Registrar el montaje como figura",
      "Relacionar observación, modelo y publicación",
    ],
    results: [
      "No existen resultados científicos reales en este contenido DEMO.",
    ],
    limitations:
      "Los textos, relaciones y figuras son exclusivamente demostrativos.",
    technologies: [
      "Óptica — DEMO",
      "Control — DEMO",
      "Adquisición de imagen — DEMO",
    ],
    modelSlugs: ["vision-ejemplo"],
    publicationIds: ["pub-demo-01"],
    institutions: ["Institución colaboradora por confirmar"],
    figures: [
      {
        number: "01",
        title: "Trayectoria óptica abstracta",
        caption: "Esquema CSS demostrativo; no representa un montaje real.",
      },
    ],
  },
  {
    slug: "imagen-computacional-demostrativa",
    title: "Investigación demostrativa en imagen computacional",
    area: "Procesamiento de imágenes",
    status: "DEMO · borrador",
    period: "Periodo por confirmar",
    summary:
      "Una segunda escala editorial para mostrar preguntas, procesos y evidencia todavía no incorporada.",
    objective:
      "Explorar una presentación pública rigurosa antes de disponer del contenido real.",
    methodology: [
      "Entrada visual de ejemplo",
      "Transformación documentada",
      "Revisión humana",
    ],
    limitations: "Sin datos, métricas ni resultados reales.",
    publicationIds: ["pub-demo-02"],
  },
  {
    slug: "integracion-ia-demostrativa",
    title: "Investigación demostrativa de integración con IA",
    area: "Inteligencia artificial",
    status: "DEMO · borrador",
    period: "Periodo por confirmar",
    summary:
      "Ejemplo de relación entre investigación, modelo y comunicación científica responsable.",
    problem: "Falta definir el problema real y sus fuentes.",
    limitations:
      "No implica desempeño, disponibilidad ni validación científica.",
    modelSlugs: ["vision-ejemplo"],
  },
];
export const models: Model[] = [
  {
    slug: "vision-ejemplo",
    title: "Modelo de visión de ejemplo",
    purpose:
      "Ilustrar cómo se presentará un modelo relacionado con una investigación.",
    version: "DEMO · versión no operativa",
    input: "Entrada pendiente de especificación",
    output: "Salida pendiente de especificación",
    limitations:
      "No es un modelo descargable ni declara métricas, entrenamiento o desempeño.",
    researchSlug: "sistema-optico-demostrativo",
  },
  {
    slug: "modelo-pendiente",
    title: "Modelo pendiente de información real",
    purpose:
      "Reservar una estructura para documentación futura sin completar campos por inferencia.",
    version: "DEMO",
    input: "Sin información",
    output: "Sin información",
    limitations: "Ficha vacía de referencia; no corresponde a un sistema real.",
  },
];
export const publications: Publication[] = [
  {
    id: "pub-demo-01",
    year: "Año por confirmar",
    title: "Publicación pendiente de información real",
    type: "Referencia DEMO",
    status: "Metadatos no disponibles",
    researchSlug: "sistema-optico-demostrativo",
  },
  {
    id: "pub-demo-02",
    year: "Año por confirmar",
    title: "Segunda publicación demostrativa",
    type: "Referencia DEMO",
    status: "Autoría, medio y enlace pendientes",
    researchSlug: "imagen-computacional-demostrativa",
  },
];
export const institutions: Institution[] = [
  {
    name: "Institución colaboradora por confirmar",
    relationship: "Colaboración DEMO",
    period: "Fechas pendientes",
    note: "El nombre real, el rol y el periodo se incorporarán solo con autorización.",
  },
  {
    name: "Afiliación pendiente de información real",
    relationship: "Afiliación DEMO",
    period: "Fechas pendientes",
    note: "Marcador editorial; no representa una relación institucional existente.",
  },
];
export function getResearch(slug: string) {
  return researches.find((item) => item.slug === slug);
}
export function getModel(slug: string) {
  return models.find((item) => item.slug === slug);
}
