import {
  ResearchArea,
  ResearchProject,
  AIPrecisionModel,
  Publication,
  Institution,
  EvidenceResult,
} from "../types/scientific-content";

export const DEMO_RESEARCH_AREAS: ResearchArea[] = [
  {
    id: "area-1",
    slug: "opto-mecatronica-metrologia",
    status: "published",
    isDemo: true,
    createdAt: "2026-01-15T00:00:00Z",
    updatedAt: "2026-07-20T00:00:00Z",
    title: "Opto-mecatrónica y Metrología Óptica de Alta Precisión",
    coreQuestion:
      "¿Cómo medir deformaciones sub-micrométricas en tejidos biológicos en tiempo real sin contacto destructivo?",
    summary:
      "Investigación enfocada en la integración de interferometría digital de moteado (DSPI), posicionamiento piezoeléctrico cerrado y sensores de imagen de alto rango dinámico para caracterización mecánica tisular.",
    methodology:
      "Interferometría de speckle dinámico, modulación de fase óptica síncrona a 1 kHz e instrumentación opto-mecánica guiada por retroalimentación cerrada.",
    evidenceReference:
      "Demostrado en prototipo óptico de laboratorio (Registro DEMO-OPT-2025).",
  },
  {
    id: "area-2",
    slug: "procesamiento-imagenes-biomedicas",
    status: "published",
    isDemo: true,
    createdAt: "2026-01-15T00:00:00Z",
    updatedAt: "2026-07-20T00:00:00Z",
    title: "Procesamiento Digital de Imágenes Biológicamente Guiado",
    coreQuestion:
      "¿Es posible reconstruir mapas topográficos corneales con baja iluminación reduciendo la exposición lumínica al paciente?",
    summary:
      "Desarrollo de algoritmos de desempaquetado de fase (phase unwrapping) y filtrado adaptativo no local de ruido speckle en secuencias de interferogramas oculares.",
    methodology:
      "Transformadas espectrales orientadas, filtrado no local adaptativo y algoritmos de optimización convexa en GPU.",
    evidenceReference:
      "Validado en banco de prueba sintético y biomodelos (Registro DEMO-IMG-2025).",
  },
  {
    id: "area-3",
    slug: "ia-diagnostico-optico",
    status: "published",
    isDemo: true,
    createdAt: "2026-01-15T00:00:00Z",
    updatedAt: "2026-07-20T00:00:00Z",
    title: "Inteligencia Artificial Aplicada a Tomografía de Coherencia Óptica",
    coreQuestion:
      "¿Pueden las redes profundas restringidas físicamente identificar bordes tisulares con menos de 100 muestras etiquetadas?",
    summary:
      "Modelos de aprendizaje profundo informados por las leyes físicas de propagación de la luz (PINNs) para la segmentación y reconstrucción automática en OCT clínica.",
    methodology:
      "Physics-Informed Neural Networks (PINN), cuantificación de incertidumbre bayesiana y redes convolucionales hiper-livianas en tiempo real.",
    evidenceReference:
      "Evaluado en conjunto de datos clínico DEMO con métrica DICE 0.948.",
  },
];

export const DEMO_PROJECTS: ResearchProject[] = [
  {
    id: "proj-1",
    slug: "interferometro-corneal-portatil",
    status: "published",
    isDemo: true,
    createdAt: "2026-02-01T00:00:00Z",
    updatedAt: "2026-07-22T00:00:00Z",
    title: "Dispositivo Interferométrico Portátil para Evaluación Corneal",
    areaSlug: "opto-mecatronica-metrologia",
    problemStatement:
      "Los topógrafos corneales convencionales sufren artefactos severos por micro-movimientos involuntarios del ojo durante el barrido de captura, generando errores de diagnóstico keratocónico.",
    deviceProcessDescription:
      "El sistema utiliza un láser de diodo a 632.8 nm acoplado a un espejo piezoeléctrico de alta velocidad (1 kHz) que compensa la sacada ocular antes del registro de patrones de franjas mediante un interferómetro de Twyman-Green modificado.",
    evidenceSummary:
      "Reducción del error de fase del 68% respecto a captura estática convencional en condiciones de laboratorio no controladas.",
    boundaryConditions: [
      "Requiere estabilidad térmica del módulo óptico en (+/- 0.5 °C).",
      "Rango dinámico de medición limitado a deformaciones de 0.1 a 50 micras.",
      "Tasa de cuadros máxima del sensor CCD de captura: 120 fps.",
    ],
    publicationIds: ["pub-1"],
    opticalDiagramSvg: `
      <svg viewBox="0 0 700 220" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
        <defs>
          <linearGradient id="laserGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ef4444" stop-opacity="0.8"/>
            <stop offset="50%" stop-color="#ef4444" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.9"/>
          </linearGradient>
        </defs>
        <!-- Grilla de alineación óptica -->
        <path d="M 0 110 L 700 110" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1"/>
        <path d="M 280 0 L 280 220" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1"/>
        
        <!-- Láser -->
        <rect x="20" y="85" width="100" height="50" stroke="#38bdf8" stroke-width="1.5" fill="#0f172a" rx="4"/>
        <text x="70" y="115" fill="#f8fafc" font-size="11" text-anchor="middle" font-family="monospace">LÁSER DIODO (632nm)</text>
        
        <!-- Haz de luz -->
        <line x1="120" y1="110" x2="280" y2="110" stroke="url(#laserGlow)" stroke-width="3"/>
        
        <!-- Divisor de haz -->
        <polygon points="260,80 300,110 260,140" stroke="#38bdf8" stroke-width="2" fill="#1e293b" fill-opacity="0.6"/>
        <text x="280" y="160" fill="#94a3b8" font-size="10" text-anchor="middle" font-family="sans-serif">DIVISOR DE HAZ 50/50</text>
        
        <!-- Brazo de referencia (Piezo) -->
        <line x1="280" y1="110" x2="280" y2="180" stroke="#ef4444" stroke-width="2.5"/>
        <rect x="230" y="180" width="100" height="30" stroke="#10b981" stroke-width="1.5" fill="#022c22" rx="3"/>
        <text x="280" y="200" fill="#10b981" font-size="10" text-anchor="middle" font-family="monospace">PIEZO (1 kHz feedback)</text>
        
        <!-- Brazo de muestra -->
        <line x1="280" y1="110" x2="520" y2="110" stroke="#38bdf8" stroke-width="2.5"/>
        <circle cx="530" cy="110" r="30" stroke="#38bdf8" stroke-width="2" fill="#0369a1" fill-opacity="0.3"/>
        <text x="530" y="114" fill="#f8fafc" font-size="10" text-anchor="middle" font-family="sans-serif">OJO / MUESTRA</text>
        
        <!-- Sensor CCD -->
        <line x1="280" y1="110" x2="280" y2="35" stroke="#10b981" stroke-width="2" stroke-dasharray="2 2"/>
        <rect x="230" y="5" width="100" height="30" stroke="#a855f7" stroke-width="1.5" fill="#1e1b4b" rx="3"/>
        <text x="280" y="25" fill="#c084fc" font-size="10" text-anchor="middle" font-family="monospace">SENSOR CMOS/CCD</text>
      </svg>
    `,
  },
  {
    id: "proj-2",
    slug: "micro-camara-espectral-retiniana",
    status: "published",
    isDemo: true,
    createdAt: "2026-03-10T00:00:00Z",
    updatedAt: "2026-07-28T00:00:00Z",
    title: "Cámara Hiperespectral Compacta para Mapeo de Oxigenación Retiniana",
    areaSlug: "procesamiento-imagenes-biomedicas",
    problemStatement:
      "La saturación de oxígeno en micro-vasos retinianos requiere múltiples filtros ópticos mecánicos lentos que fatigan al paciente.",
    deviceProcessDescription:
      "Integración de una matriz de micro-filtros Fabry-Pérot directamente sobre un sensor CMOS, combinada con un algoritmo de desmezclado espectral en tiempo real.",
    evidenceSummary:
      "Captura instantánea de 16 bandas espectrales (450nm - 900nm) a 60 cuadros por segundo sin partes móviles.",
    boundaryConditions: [
      "Requiere calibración espectral previa con lámpara de xenón certificada.",
      "Resolución espacial efectiva: 1024 x 1024 píxeles por banda.",
    ],
    publicationIds: ["pub-2"],
  },
];

export const DEMO_AI_MODELS: AIPrecisionModel[] = [
  {
    id: "model-1",
    slug: "oct-boundary-pinn-v2",
    status: "published",
    isDemo: true,
    createdAt: "2026-03-10T00:00:00Z",
    updatedAt: "2026-07-25T00:00:00Z",
    name: "OCT-Boundary-PINN",
    version: "2.1.0",
    intendedUse:
      "Detección y delimitación automática de capas retinianas en cortes B-scan de Tomografía de Coherencia Óptica (OCT) mediante redes informadas físicamente.",
    inputs: [
      "Imagen escala de grises B-scan (512 x 496 píxeles)",
      "Matriz de calibración de contraste óptico",
    ],
    outputs: [
      "Máscara multiclase de 9 capas tisulares",
      "Mapa de incertidumbre espacial de fase",
    ],
    precisionMetrics: {
      "Dice Score Promedio": "0.948",
      "Error de Espesor Medio": "1.8 micras",
      "Latencia en Inferencia": "14 ms (CPU estándar)",
      "Muestras de Entrenamiento": "N = 450 B-scans",
    },
    limitations: [
      "No validado en imágenes con opacidad corneal severa o catarata grado 4.",
      "Requiere calibración de escala axial previa a la inferencia.",
    ],
    datasetSource:
      "Banco de datos clínico DEMO anonimizado (N = 450 B-scans etiquetados manualmente).",
  },
  {
    id: "model-2",
    slug: "speckle-filter-unet-v1",
    status: "published",
    isDemo: true,
    createdAt: "2026-04-12T00:00:00Z",
    updatedAt: "2026-07-29T00:00:00Z",
    name: "Speckle-Filter-UNet",
    version: "1.0.4",
    intendedUse:
      "Reducción profunda de ruido de moteado (speckle noise) en imágenes interferométricas preservando bordes sub-micrométricos.",
    inputs: ["Interferograma envuelto (1024 x 1024 flotante)"],
    outputs: ["Interferograma filtrado con SNR mejorado"],
    precisionMetrics: {
      "Mejora SNR": "+14.2 dB",
      "Conservación de Bordes (SSIM)": "0.982",
      "Tiempo por Cuadro": "8 ms (GPU RTX)",
    },
    limitations: ["Optimizado para láser monocromático a 632.8 nm."],
    datasetSource:
      "Simulación sintética de interferogramas con modelos de dispersión de Rayleigh.",
  },
];

export const DEMO_PUBLICATIONS: Publication[] = [
  {
    id: "pub-1",
    status: "published",
    isDemo: true,
    createdAt: "2025-05-10T00:00:00Z",
    updatedAt: "2026-01-10T00:00:00Z",
    year: 2025,
    title:
      "Dynamic Speckle Interferometry for Sub-Micron Ocular Tissue Characterization",
    authors: [
      "Investigador Principal (DEMO)",
      "Colaborador A.",
      "Colaborador B.",
    ],
    journalOrVenue: "Journal of Biomedical Optics & Opto-Mechatronics",
    doi: "10.1000/demo.jbo.2025.0412",
    externalUrl: "https://doi.org/10.1000/demo.jbo.2025.0412",
    category: "opto-mecatronica",
  },
  {
    id: "pub-2",
    status: "published",
    isDemo: true,
    createdAt: "2024-11-20T00:00:00Z",
    updatedAt: "2026-01-10T00:00:00Z",
    year: 2024,
    title:
      "Physics-Informed Deep Learning for Phase Unwrapping in Low-Light Topography",
    authors: ["Investigador Principal (DEMO)", "Colaborador C."],
    journalOrVenue: "IEEE Transactions on Medical Imaging",
    doi: "10.1109/TMI.2024.331201",
    externalUrl: "https://doi.org/10.1109/TMI.2024.331201",
    category: "image-processing",
  },
  {
    id: "pub-3",
    status: "published",
    isDemo: true,
    createdAt: "2023-08-15T00:00:00Z",
    updatedAt: "2026-01-10T00:00:00Z",
    year: 2023,
    title:
      "Compact Fabry-Perot Hyperspectral Sensor for Retinal Oximetry Mapping",
    authors: ["Investigador Principal (DEMO)", "Colaborador D."],
    journalOrVenue: "Optics Letters",
    doi: "10.1364/OL.489102",
    externalUrl: "https://doi.org/10.1364/OL.489102",
    category: "opto-mecatronica",
  },
];

export const DEMO_INSTITUTIONS: Institution[] = [
  {
    id: "inst-1",
    status: "published",
    isDemo: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    name: "Centro de Investigación en Óptica y Física Aplicada",
    role: "Investigador Titular de Laboratorio Opto-Mecatrónico",
    startDate: "2021",
    isCurrent: true,
    location: "México",
  },
  {
    id: "inst-2",
    status: "published",
    isDemo: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    name: "Departamento de Ingeniería Biomédica e Imágenes",
    role: "Profesor de Asignatura y Director de Tesis",
    startDate: "2018",
    endDate: "2023",
    isCurrent: false,
    location: "México",
  },
];

export const DEMO_EVIDENCE_RESULTS: EvidenceResult[] = [
  {
    id: "evid-1",
    status: "published",
    isDemo: true,
    createdAt: "2026-02-15T00:00:00Z",
    updatedAt: "2026-07-20T00:00:00Z",
    title: "Comparativa de Desempaquetado de Fase en Interferometría Speckle",
    claim:
      "El algoritmo adaptativo recupera el mapa continuo de elevación sin saltos de 2pi incluso con relación señal/ruido inferior a 5 dB.",
    rawSignalLabel:
      "Patrón de franjas envolvadas con ruido de moteado (Raw Camera)",
    reconstructedSignalLabel:
      "Superficie 3D continua de elevación reconstruida (Algoritmo DEMO)",
    metrics: "SNR +14.2 dB · Error RMS 0.04 lambda",
    sourcePublicationId: "pub-2",
  },
];
