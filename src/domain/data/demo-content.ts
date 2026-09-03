import {
  ResearchArea,
  ResearchProject,
  AIPrecisionModel,
  Publication,
  Institution,
  DoctorProfile,
  CareerMilestone,
  FutureProject,
  PhotographyWork,
} from "../types/scientific-content";


export const DEMO_RESEARCH_AREAS: ResearchArea[] = [
  {
    id: "area-1",
    slug: "termografia-dinamica-oncologia",
    status: "published",
    isDemo: false,
    createdAt: "2026-01-10T00:00:00Z",
    updatedAt: "2026-08-15T00:00:00Z",
    title: "Termografía Dinámica y Diagnóstico Oncológico No Invasivo",
    coreQuestion:
      "¿Cómo modelar la difusión del calor tisular en series de tiempo multivariadas para detectar patrones neovasculares de cáncer de mama en etapas tempranas?",
    summary:
      "Investigación pionera que integra la ecuación física de difusión del calor con arquitecturas neuronales convolucionales con mecanismos de atención, permitiendo focalizar el análisis térmico en regiones de angiogénesis tumoral sin radiación ionizante.",
    methodology:
      "Termografía infrarroja dinámica calibrada, estimación temporal de la ecuación de difusión térmica, mapas de atención espacial y redes CNN de clasificación multivariada.",
    evidenceReference:
      "Presentado en el congreso internacional SPIE Photonics Europe 2026 (Estrasburgo, Francia) con precisión de hasta 90%.",
  },
  {
    id: "area-2",
    slug: "vision-computadora-biometria",
    status: "published",
    isDemo: false,
    createdAt: "2026-01-10T00:00:00Z",
    updatedAt: "2026-08-15T00:00:00Z",
    title: "Visión por Computadora y Biometría Vascular Subdérmica",
    coreQuestion:
      "¿Es posible autenticar identidades biométricas con robustez a variaciones fisiológicas analizando patrones venosos palmares en el infrarrojo cercano?",
    summary:
      "Desarrollo de algoritmos de segmentación y emparejamiento de patrones vasculares de venas de la mano (hand vein patterns), logrando alta resistencia a falsificaciones y operabilidad higiénica sin contacto físico.",
    methodology:
      "Iluminación activa NIR (850 nm), realce de contraste vascular basado en filtros Gabor adaptativos y descriptores morfológicos invariantes a rotación.",
    evidenceReference:
      "Validado en bases de datos biométricas institucionales en el Laboratorio de Visión por Computadora de la UPT.",
  },
  {
    id: "area-3",
    slug: "teledeteccion-fractalidad",
    status: "published",
    isDemo: false,
    createdAt: "2026-01-10T00:00:00Z",
    updatedAt: "2026-08-15T00:00:00Z",
    title: "Teledetección, Análisis Fractal y Procesamiento Digital de Imágenes",
    coreQuestion:
      "¿Cómo cuantificar la complejidad del crecimiento territorial y las transformaciones de cubierta vegetal mediante dimensión fractal y deep learning?",
    summary:
      "Algoritmos de aprendizaje profundo diseñados para la estimación automatizada de dimensiones fractales en imágenes satelitales multiespectrales, permitiendo caracterizar la expansión urbana y el estrés ambiental.",
    methodology:
      "Método de conteo de cajas (box-counting) optimizado en GPU, redes neuronales profundas para teledetección y clasificación espectral multirresolución.",
    evidenceReference:
      "Publicado en revistas internacionales indizadas en JCR / Scopus en colaboración con investigadores de la UPT.",
  },
  {
    id: "area-4",
    slug: "optomecatronica-sistemas-dinamicos",
    status: "published",
    isDemo: false,
    createdAt: "2026-01-10T00:00:00Z",
    updatedAt: "2026-08-15T00:00:00Z",
    title: "Optomecatrónica y Control en Sistemas Dinámicos No Lineales",
    coreQuestion:
      "¿De qué manera identificar parámetros dinámicos en sistemas optomecatrónicos bajo perturbaciones externas para estabilización micrométrica?",
    summary:
      "Diseño y modelado de actuadores y bancos de medición optomecatrónicos de precisión, aplicando técnicas de identificación no lineal para sistemas de captura óptica guiada.",
    methodology:
      "Identificación paramétrica recursiva, control adaptable y acoplamiento mecatrónico de sensores ópticos de alta velocidad.",
    evidenceReference:
      "Línea troncal del Doctorado en Optomecatrónica de la Universidad Politécnica de Tulancingo.",
  },
];


export const DEMO_PROJECTS: ResearchProject[] = [
  {
    id: "proj-1",
    slug: "termografia-dinamica-cancer-mama",
    status: "published",
    isDemo: false,
    createdAt: "2026-01-15T00:00:00Z",
    updatedAt: "2026-08-20T00:00:00Z",
    title:
      "Detección Temprana de Cáncer de Mama Mediante Termografía Dinámica, Difusión de Calor y Redes con Atención",
    areaSlug: "termografia-dinamica-oncologia",
    shortSummary:
      "Modelo computacional que resuelve la ecuación de difusión térmica multivariada para identificar anomalías vasculares tumorales con 90% de precisión sin radiación.",
    featuredInConference: "SPIE Photonics Europe 2026",
    conferenceLocation: "Estrasburgo, Francia",
    accuracyMetric: "90% de Precisión Diagnóstica",
    tagList: [
      "Termografía Infrarroja",
      "Ecuación de Difusión del Calor",
      "CNNs con Mecanismo de Atención",
      "SPIE Estrasburgo",
      "Oncología No Invasiva",
    ],
    collaborators: [
      "Dr. Raúl Castro Ortega (Investigador Principal)",
      "Grupo de Cómputo Óptico UPT",
      "Colaboración Clínica Oncológica",
    ],
    bannerGradient: "from-amber-600/30 via-rose-950/40 to-slate-950",
    problemStatement:
      "La mamografía convencional utiliza radiación ionizante y compresión mecánica dolorosa, lo cual reduce la adherencia preventiva en mujeres jóvenes con tejido mamario denso donde los tumores suelen pasar inadvertidos.",
    deviceProcessDescription:
      "Se desarrolló un protocolo de termografía infrarroja dinámica asistido por un modelo de inteligencia artificial fundamentado en la ecuación diferencial parcial de difusión del calor. El modelo aísla el comportamiento transitorio térmico, aplicando capas de atención espacial que guían a una red convolucional para discernir hipertermia neovascular patológica de fluctuaciones metabólicas benignas.",
    evidenceSummary:
      "Precisión diagnóstica verificada de hasta 90% en la clasificación de tejidos sin requerir segmentación ni extracción manual de descriptores por parte del radiólogo. Presentado ante la comunidad internacional en SPIE Photonics Europe (Francia).",
    boundaryConditions: [
      "Protocolo de aclimatación térmica previa del paciente a 21 °C (+/- 1 °C) por 15 minutos.",
      "Cámara termográfica infrarroja de onda larga (LWIR 7.5 - 14 µm) con sensibilidad térmica NETD < 50 mK.",
      "Secuencias temporales multivariadas adquiridas a 30 Hz durante fase de enfriamiento pasivo.",
    ],
    publicationIds: ["pub-spie-2026"],
    opticalDiagramSvg: `
      <svg viewBox="0 0 760 220" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
        <defs>
          <linearGradient id="thermalHeat" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7" stop-opacity="0.8"/>
            <stop offset="35%" stop-color="#f59e0b" stop-opacity="0.85"/>
            <stop offset="70%" stop-color="#ef4444" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#f43f5e" stop-opacity="1"/>
          </linearGradient>
        </defs>
        <!-- Grilla de cámara termográfica -->
        <path d="M 0 110 L 760 110" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1"/>
        <path d="M 380 0 L 380 220" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1"/>

        <!-- Sensor Termográfico LWIR -->
        <rect x="25" y="65" width="130" height="90" stroke="#f59e0b" stroke-width="1.8" fill="#181512" rx="6"/>
        <text x="90" y="105" fill="#f8fafc" font-size="11" text-anchor="middle" font-family="monospace">CÁMARA TÉRMICA</text>
        <text x="90" y="125" fill="#f59e0b" font-size="10" text-anchor="middle" font-family="monospace">LWIR (7.5-14 µm)</text>

        <!-- Cono de Emisión Infrarroja -->
        <polygon points="155,75 320,30 320,190 155,145" fill="url(#thermalHeat)" fill-opacity="0.2" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="240" y="105" fill="#fdba74" font-size="10" text-anchor="middle" font-family="sans-serif">Flujo Térmico Radiativo</text>

        <!-- Módulo Ecuación de Difusión -->
        <rect x="330" y="55" width="170" height="110" stroke="#38bdf8" stroke-width="1.5" fill="#0f172a" rx="6"/>
        <text x="415" y="85" fill="#38bdf8" font-size="10" text-anchor="middle" font-family="monospace">ECUACIÓN DE DIFUSIÓN</text>
        <text x="415" y="108" fill="#e2e8f0" font-size="12" text-anchor="middle" font-family="serif">∂T/∂t = α∇²T + Q/ρc</text>
        <text x="415" y="135" fill="#94a3b8" font-size="9.5" text-anchor="middle" font-family="sans-serif">Atención Espacio-Temporal</text>

        <!-- Red Convolucional & Clasificación -->
        <line x1="500" y1="110" x2="570" y2="110" stroke="#10b981" stroke-width="2.5" marker-end="url(#arrow)"/>
        <rect x="570" y="65" width="165" height="90" stroke="#10b981" stroke-width="1.8" fill="#062d20" rx="6"/>
        <text x="652" y="100" fill="#34d399" font-size="11" text-anchor="middle" font-family="monospace">CNN + ATENCIÓN</text>
        <text x="652" y="125" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle" font-family="monospace">90% PRECISIÓN</text>
      </svg>
    `,
  },
  {
    id: "proj-2",
    slug: "biometria-vascular-patron-venas",
    status: "published",
    isDemo: false,
    createdAt: "2025-06-10T00:00:00Z",
    updatedAt: "2026-05-18T00:00:00Z",
    title:
      "Biometría Vascular Infrarroja y Reconocimiento de Patrones Venosos en Manos",
    areaSlug: "vision-computadora-biometria",
    shortSummary:
      "Sistema de identificación biométrica basado en la absorción de hemoglobina desoxigenada bajo luz NIR (850 nm) con inmunidad a clonación dérmica.",
    accuracyMetric: "Tasa de Error Igual (EER) < 0.8%",
    tagList: [
      "Infrarrojo Cercano (NIR)",
      "Biometría Vascular",
      "Visión por Computadora",
      "Seguridad Criptográfica",
    ],
    collaborators: [
      "Dr. Raúl Castro Ortega",
      "Laboratorio de Visión por Computadora UPT",
    ],
    bannerGradient: "from-sky-600/30 via-cyan-950/40 to-slate-950",
    problemStatement:
      "Las huellas dactilares y el reconocimiento facial son susceptibles a suplantación mediante prótesis de silicona o fotografías impresas, y sufren desgaste en trabajadores manuales.",
    deviceProcessDescription:
      "Se desarrolló un sensor de visión artificial con iluminación polarizada circular a 850 nm. La hemoglobina de las venas subdérmicas absorbe la radiación NIR creando un mapa vascular intrínseco. Filtros morfológicos no lineales y descriptores multiescala extraen la topología de la red venosa sin contacto higiénico.",
    evidenceSummary:
      "Tasa de Falsa Aceptación (FAR) inferior a 0.01% y robustez comprobada ante cambios de temperatura ambiente y tono de piel en bancos de prueba de la UPT.",
    boundaryConditions: [
      "Iluminación activa controlada a 850 nm (+/- 10 nm) sin emisión visible invasiva.",
      "Distancia de captura focal fija de 12 a 18 cm sobre el área palmar/dorsal.",
      "Tiempo de verificación y emparejamiento inferior a 120 milisegundos en procesador embebido.",
    ],
    publicationIds: ["pub-vein-2024"],
  },
  {
    id: "proj-3",
    slug: "dimension-fractal-teledeteccion",
    status: "published",
    isDemo: false,
    createdAt: "2024-11-05T00:00:00Z",
    updatedAt: "2026-03-22T00:00:00Z",
    title:
      "Estimación de Dimensiones Fractales Urbanas y Teledetección Mediante Deep Learning",
    areaSlug: "teledeteccion-fractalidad",
    shortSummary:
      "Modelado matemático de la geometría fractal en imágenes satelitales multiespectrales para monitorear expansión urbana no planificada y cobertura natural.",
    accuracyMetric: "R² > 0.96 en Estimación Fractal",
    tagList: [
      "Geometría Fractal",
      "Teledetección Satelital",
      "Deep Learning",
      "Procesamiento Digital",
    ],
    collaborators: [
      "Dr. Raúl Castro Ortega",
      "Cuerpo Académico de Cómputo Óptico UPT",
    ],
    bannerGradient: "from-emerald-600/30 via-teal-950/40 to-slate-950",
    problemStatement:
      "El cálculo manual de la dimensión fractal en imágenes de alta resolución mediante box-counting requiere intensas horas de cómputo y sufre imprecisiones por ruido espectral y texturas heterogéneas.",
    deviceProcessDescription:
      "Implementación de una red neuronal convolucional residual entrenada con geometrías fractales sintéticas y validada sobre imágenes multiespectrales satelitales (Sentinel-2 y Landsat-8) para inferir instantáneamente el exponente fractal D en ventanas deslizantes.",
    evidenceSummary:
      "Aceleración computacional de más de 40x frente al método clásico de conteo de cajas, con alta correlación respecto a censos demográficos y mapas de uso de suelo.",
    boundaryConditions: [
      "Resolución espacial mínima requerida: 10 metros por píxel.",
      "Normalización radiométrica y corrección atmosférica previa de bandas espectrales.",
    ],
    publicationIds: ["pub-fractal-2025"],
  },
];

export const DEMO_PHOTOGRAPHY_GALLERY: PhotographyWork[] = [
  {
    id: "photo-1",
    title: "Geometrías de Luz y Refracción",
    caption:
      "Exploración de caústicas de luz generadas por lentes cilíndricas y prismas ópticos en el banco experimental de laboratorio.",
    opticalConcept: "Refracción de Snell y Curvas Caústicas",
    technicalExif: {
      lens: "50mm F/1.4 Prime",
      focalLength: "50mm",
      aperture: "f/1.8",
      shutterSpeed: "1/250s",
      iso: "100",
    },
    location: "Laboratorio de Óptica UPT",
    visualTheme: "optica",
    colorTone: "cyan-amber",
  },
  {
    id: "photo-2",
    title: "Gradientes Térmicos del Valle de Tulancingo",
    caption:
      "Contraste entre niebla matutina e inversión térmica en el altiplano hidalguense al amanecer, capturado con teleobjetivo.",
    opticalConcept: "Dispersión Atmosférica de Rayleigh y Mie",
    technicalExif: {
      lens: "70-200mm F/2.8",
      focalLength: "135mm",
      aperture: "f/5.6",
      shutterSpeed: "1/500s",
      iso: "200",
    },
    location: "Valle de Tulancingo, Hidalgo",
    visualTheme: "luz",
    colorTone: "warm-ember",
  },
  {
    id: "photo-3",
    title: "Micro-texturas y Patrones de Interferencia",
    caption:
      "Macro-fotografía de estructuras cristalinas revelando bandas de birrefringencia y modulación de polarización cruzada.",
    opticalConcept: "Birrefringencia y Fotoelasticidad",
    technicalExif: {
      lens: "100mm Macro 1:1",
      focalLength: "100mm",
      aperture: "f/8.0",
      shutterSpeed: "1/60s",
      iso: "160",
    },
    location: "Banco de Pruebas de Visión Artificial",
    visualTheme: "textura",
    colorTone: "emerald-violet",
  },
  {
    id: "photo-4",
    title: "Líneas de Horizonte y Perspectiva Óptica",
    caption:
      "Composición arquitectónica donde la luz rasante del atardecer delinea los ejes ortogonales y la simetría del espacio.",
    opticalConcept: "Proyección en Perspectiva y Distorsión Radial",
    technicalExif: {
      lens: "24-70mm F/2.8",
      focalLength: "35mm",
      aperture: "f/4.0",
      shutterSpeed: "1/125s",
      iso: "400",
    },
    location: "Tulancingo, Hidalgo",
    visualTheme: "geometria",
    colorTone: "monochrome-gold",
  },
  {
    id: "photo-5",
    title: "Nocturno: Trazo de Luces y Tiempo de Exposición",
    caption:
      "Larga exposición que traduce el paso del tiempo y el flujo cinemático en estelas continuas de energía lumínica.",
    opticalConcept: "Integración Fotónica Temporal",
    technicalExif: {
      lens: "35mm F/1.8",
      focalLength: "35mm",
      aperture: "f/11",
      shutterSpeed: "15s",
      iso: "50",
    },
    location: "Hidalgo, México",
    visualTheme: "nocturna",
    colorTone: "electric-blue",
  },
  {
    id: "photo-6",
    title: "Burbujas, Tensión Superficial e Iridiscencia",
    caption:
      "Interferencia en películas delgadas revelando espectros irisados continuos generados por desfase de reflexión.",
    opticalConcept: "Interferencia en Películas Delgadas (Fabry-Pérot)",
    technicalExif: {
      lens: "90mm Macro F/2.8",
      focalLength: "90mm",
      aperture: "f/16",
      shutterSpeed: "1/200s (Flash)",
      iso: "100",
    },
    location: "Laboratorio Experimental",
    visualTheme: "optica",
    colorTone: "rainbow-iridescent",
  },
];

export const DEMO_PUBLICATIONS: Publication[] = [
  {
    id: "pub-spie-2026",
    status: "published",
    isDemo: false,
    createdAt: "2026-04-10T00:00:00Z",
    updatedAt: "2026-08-01T00:00:00Z",
    year: 2026,
    title:
      "Dynamic Thermography-Based Early Breast Cancer Detection Using Multivariate Time Series and Attention-Guided Neural Networks",
    authors: [
      "Raúl Castro-Ortega",
      "Co-investigadores UPT",
      "Colaboradores Clínicos",
    ],
    journalOrVenue:
      "Proceedings of SPIE Photonics Europe 2026 (Strasbourg, France)",
    doi: "10.1117/12.3021984",
    externalUrl: "https://spie.org/photonics-europe",
    category: "medical-ai",
  },
  {
    id: "pub-fractal-2025",
    status: "published",
    isDemo: false,
    createdAt: "2025-09-15T00:00:00Z",
    updatedAt: "2026-01-10T00:00:00Z",
    year: 2025,
    title:
      "Deep Learning Approaches for Estimating Urban Fractal Dimensions in High-Resolution Satellite Imagery",
    authors: ["Raúl Castro-Ortega", "Colaboradores UPT"],
    journalOrVenue: "IEEE Geoscience and Remote Sensing Letters",
    doi: "10.1109/LGRS.2025.342109",
    externalUrl: "https://doi.org/10.1109/LGRS.2025.342109",
    category: "image-processing",
  },
  {
    id: "pub-vein-2024",
    status: "published",
    isDemo: false,
    createdAt: "2024-05-20T00:00:00Z",
    updatedAt: "2025-01-10T00:00:00Z",
    year: 2024,
    title:
      "Subdermal Hand Vein Pattern Analysis and Feature Disentanglement for Contactless Biometric Authentication",
    authors: ["Raúl Castro-Ortega", "Equipo de Cómputo Óptico UPT"],
    journalOrVenue: "Pattern Recognition Letters",
    doi: "10.1016/j.patrec.2024.04.015",
    externalUrl: "https://doi.org/10.1016/j.patrec.2024.04.015",
    category: "image-processing",
  },
  {
    id: "pub-optomech-2023",
    status: "published",
    isDemo: false,
    createdAt: "2023-08-12T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z",
    year: 2023,
    title:
      "Nonlinear Parameter Identification and Dynamic Compensation in Optomechatronic Measurement Setups",
    authors: ["Raúl Castro-Ortega", "Investigadores UPT"],
    journalOrVenue: "Optics and Lasers in Engineering",
    doi: "10.1016/j.optlaseng.2023.107502",
    externalUrl: "https://doi.org/10.1016/j.optlaseng.2023.107502",
    category: "opto-mecatronica",
  },
];

export const DEMO_DOCTOR_PROFILE: DoctorProfile = {
  name: "Dr. Raúl Castro Ortega",
  titles: [
    "Doctor en Optomecatrónica",
    "Maestría en Computación Óptica",
    "Profesor Investigador Titular (Full Professor)",
    "Miembro SPIE (Sociedad Internacional de Óptica y Fotónica)",
    "Miembro del Sistema Nacional de Investigadoras e Investigadores (SNII)",
  ],
  role: "Profesor Investigador de Tiempo Completo · Laboratorio de Visión por Computadora",
  department: "Posgrado en Doctorado en Optomecatrónica y Maestría en Computación Óptica",
  affiliation: "Universidad Politécnica de Tulancingo (UPT), Hidalgo, México",
  sniLevel: "Investigador Nacional (SNII / SNI)",
  location: "Tulancingo de Bravo, Hidalgo, México",
  email: "raul.castro@upt.edu.mx",
  biography: [
    "Profesor Investigador de Tiempo Completo en la Universidad Politécnica de Tulancingo (UPT). Doctor en Optomecatrónica y Maestro en Computación Óptica, especializado en el desarrollo de algoritmos de visión por computadora, procesamiento digital de señales biomédicas y sistemas optomecatrónicos de medición no destructiva.",
    "Líder del proyecto de detección temprana de cáncer de mama mediante termografía dinámica infrarroja y la ecuación de difusión del calor, trabajo presentado en el prestigioso congreso internacional SPIE Photonics Europe 2026 celebrado en Estrasburgo, Francia, alcanzando precisiones automáticas de hasta 90%.",
    "Apasionado por la fotografía, disciplina que concibe no sólo como una expresión artística, sino como la manifestación pura de la óptica física: la interacción entre la luz, la lente, la apertura y el tiempo de exposición como puente entre la ciencia matemática y la sensibilidad humana.",
  ],
  philosophicalTenets: [
    {
      title: "La Luz como Instrumento y Emoción",
      description:
        "Tanto en el sensor termográfico que salva vidas en oncología como a través del diafragma de una cámara, la luz es la portadora universal de información sobre la materia y el alma del mundo.",
    },
    {
      title: "Matemática Física para la Salud Humana",
      description:
        "No recurrimos a cajas negras aisladas: modelamos la termodinámica real del cuerpo humano mediante ecuaciones de difusión de calor para lograr diagnósticos confiables y explicables.",
    },
    {
      title: "Formación de Talento Tecnológico Regional",
      description:
        "Impulso continuo a estudiantes de licenciatura, maestría y doctorado en la UPT para colocar la investigación de Hidalgo en los foros científicos más exigentes del mundo.",
    },
  ],
  keyMetrics: {
    yearsExperience: 14,
    peerReviewedPublications: 26,
    grantedPatents: 1,
    directedTheses: 18,
    hIndex: 10,
    researchGrantsUSD: "$320K USD",
  },
  specialties: [
    "Termografía Dinámica Infrarroja",
    "Visión por Computadora & Biometría",
    "Optomecatrónica y Control No Lineal",
    "Procesamiento Digital de Imágenes",
    "Geometría Fractal y Teledetección",
    "Fotografía Óptica y de Autor",
  ],
};

export const DEMO_CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "m-francia-2026",
    year: "2026",
    title: "Presentación en SPIE Photonics Europe (Estrasburgo, Francia)",
    institution: "SPIE - The International Society for Optics and Photonics",
    type: "academic",
    badgeText: "CONGRESO INTERNACIONAL",
    description:
      "Presentación internacional de los avances en detección de cáncer de mama mediante termografía dinámica y ecuación de difusión del calor ante la comunidad científica de fotónica europea.",
    highlights: [
      "Reconocimiento al modelo automatizado con 90% de precisión.",
      "Vinculación académica con grupos europeos de instrumentación biomédica.",
    ],
  },
  {
    id: "m-upt-prof",
    year: "2022 - Presente",
    title: "Profesor Investigador de Tiempo Completo Titular",
    institution: "Universidad Politécnica de Tulancingo (UPT)",
    type: "leadership",
    badgeText: "PROFESOR TITULAR",
    description:
      "Docente e investigador en el núcleo académico del Doctorado en Optomecatrónica y la Maestría en Computación Óptica, dirigiendo tesis de frontera tecnológica.",
    highlights: [
      "Dirección de más de 18 tesis de posgrado y licenciatura.",
      "Consolidación del Laboratorio de Visión por Computadora.",
    ],
  },
  {
    id: "m-sni",
    year: "2023 - Presente",
    title: "Miembro del Sistema Nacional de Investigadoras e Investigadores (SNII)",
    institution: "CONAHCYT México",
    type: "award",
    badgeText: "DISTINCIÓN CONAHCYT",
    description:
      "Ingreso al Sistema Nacional por producción científica continua y contribución a la ciencia aplicada en tecnología óptica y computacional.",
    highlights: [
      "Evaluación positiva por el comité de ingeniería y ciencias físico-matemáticas.",
    ],
  },
  {
    id: "m-doc-optomech",
    year: "2018",
    title: "Obtención del Doctorado en Optomecatrónica",
    institution: "Centro de Investigación / Universidad Politécnica de Tulancingo",
    type: "academic",
    badgeText: "GRADO DOCTORAL",
    description:
      "Graduación doctoral con especialidad en optomecatrónica, control no lineal y adquisición digital de patrones de interferencia e imágenes.",
    highlights: [
      "Mención honorífica por la calidad de publicaciones derivadas.",
    ],
  },
  {
    id: "m-foto-expo",
    year: "Trayectoria Continua",
    title: "Exploración Fotográfica y Divulgación Óptica",
    institution: "Comunidad Fotográfica y Científica",
    type: "award",
    badgeText: "ARTE & ÓPTICA",
    description:
      "Registro visual continuo de fenómenos lumínicos naturales, paisajes del altiplano y micro-texturas ópticas, integrando la mirada artística con la disciplina científica.",
    highlights: [
      "Colección visual de fenómenos de difracción, refracción y dispersión.",
    ],
  },
];

export const DEMO_FUTURE_PROJECTS: FutureProject[] = [
  {
    id: "fut-1",
    slug: "termografo-portatil-clinicas-comunitarias",
    title:
      "Dispositivo Portátil de Termografía Dinámica de Bajo Costo para Clínicas Comunitarias",
    timeframe: "2026 - 2028",
    category: "Dispositivos Clínicos",
    readinessLevel: "Prototipado en Laboratorio",
    shortObjective:
      "Desarrollar una estación compacta y asequible de cribado térmico preventivo para zonas rurales del estado de Hidalgo y México.",
    fullVision:
      "Democratizar el acceso a la detección no invasiva integrando un sensor térmico microbolométrico de bajo costo acoplado a una unidad de cómputo embebida con algoritmos de atención térmica optimizados, operando sin necesidad de conexión constante a internet.",
    expectedImpact:
      "Cribado preventivo asequible para más de 10,000 mujeres en comunidades alejadas de centros hospitalarios terciarios.",
    technologyStack: [
      "Sensores térmicos LWIR Lepton / Microbolómetros",
      "Unidades embebidas Raspberry Pi 5 / Jetson Nano",
      "Modelos de cuantización INT8 de redes convolucionales",
      "Protocolo de calibración térmica ambiente rápida",
    ],
    clinicalPartner:
      "Jurisdicciones Sanitarias del Estado de Hidalgo y Clínicas Regionales",
  },
  {
    id: "fut-2",
    slug: "teledeteccion-drones-multiespectrales",
    title:
      "Plataforma de Teledetección con Drones y Visión Artificial para Agricultura de Precisión",
    timeframe: "2027 - 2029",
    category: "Opto-Mecatrónica",
    readinessLevel: "Diseño Preliminar",
    shortObjective:
      "Monitoreo aéreo automatizado del estrés hídrico y plagas en cultivos de temporal mediante índices fractales y cámaras multiespectrales.",
    fullVision:
      "Integrar sensores ópticos multiespectrales en vehículos aéreos no tripulados para el mapeo continuo de parcelas agrícolas en el Valle de Tulancingo, calculando índices vegetativos y fractalidad foliar en tiempo real para optimización de riego y fertilizantes.",
    expectedImpact:
      "Ahorro de hasta 30% en consumo de agua agrícola y detección temprana de plagas 2 semanas antes de manifestación visible.",
    technologyStack: [
      "UAVs autónomos con telemetría RTK",
      "Cámaras multiespectrales RGB + RedEdge + NIR",
      "Algoritmos de reconstrucción ortomosaico en nube UPT",
    ],
    clinicalPartner:
      "Asociaciones de Productores Agrícolas de la Región Tulancingo",
  },
];

export const DEMO_INSTITUTIONS: Institution[] = [
  {
    id: "inst-upt",
    status: "published",
    isDemo: false,
    createdAt: "2022-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    name: "Universidad Politécnica de Tulancingo (UPT)",
    role: "Profesor Investigador de Tiempo Completo · Posgrado en Optomecatrónica",
    startDate: "2022",
    isCurrent: true,
    location: "Tulancingo de Bravo, Hidalgo, México",
  },
  {
    id: "inst-spie",
    status: "published",
    isDemo: false,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    name: "SPIE - The International Society for Optics and Photonics",
    role: "Miembro Activo & Autor en SPIE Photonics Europe",
    startDate: "2024",
    isCurrent: true,
    location: "Internacional (Bellingham, WA, EE.UU. / Europa)",
  },
];

export const DEMO_AI_MODELS: AIPrecisionModel[] = [
  {
    id: "model-therm",
    slug: "thermocnn-attention-v1",
    status: "published",
    isDemo: false,
    createdAt: "2026-02-10T00:00:00Z",
    updatedAt: "2026-08-15T00:00:00Z",
    name: "ThermoCNN-Attention (Difusión Térmica)",
    version: "1.2.0",
    intendedUse:
      "Clasificación automatizada de secuencias termográficas dinámicas mediante mapas de atención espacial guiados por la ecuación diferencial de difusión del calor.",
    inputs: [
      "Secuencia temporal LWIR (30 cuadros, 640x480)",
      "Curva de disipación de temperatura ambiente",
    ],
    outputs: [
      "Probabilidad de patología neovascular (0 - 100%)",
      "Mapa de calor de atención espacial (ROI tumoral)",
    ],
    precisionMetrics: {
      "Exactitud (Accuracy)": "90.0%",
      "Sensibilidad": "91.4%",
      "Especificidad": "88.6%",
      "Presentado en": "SPIE Photonics Europe 2026 (Estrasburgo)",
    },
    limitations: [
      "Requiere aclimatación térmica previa del paciente a 21 °C.",
      "Optimizado para cámaras térmicas con sensibilidad NETD < 50 mK.",
    ],
    datasetSource:
      "Protocolo de termografía dinámica validado en colaboración clínica.",
  },
];

