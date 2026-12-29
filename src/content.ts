export type Language = 'es' | 'en';

export interface LocalizedString {
  es: string;
  en: string;
}

export interface ClientProfile {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  benefits: {
    es: string[];
    en: string[];
  };
  ctaText: LocalizedString;
}

export const CLIENT_PROFILES: ClientProfile[] = [
  {
    id: 'arquitectura',
    title: {
      es: 'Estudios de Arquitectura',
      en: 'Architecture Studios'
    },
    subtitle: {
      es: 'Optimización bioclimática y evidencias para concursos y proyectos ejecutivos',
      en: 'Bioclimatic optimization and technical evidence for tenders and executive projects'
    },
    benefits: {
      es: [
        'Simulación paramétrica de envolventes y protecciones solares en anteproyecto.',
        'Estudios de iluminación natural (Radiance) y ventilación pasiva o CFD.',
        'Evidencias justificativas para cumplimiento de CTE y sellos ambientales.'
      ],
      en: [
        'Parametric envelope and solar shading simulation at conceptual design stage.',
        'Daylight studies (Radiance) and natural ventilation or CFD models.',
        'Substantiating technical evidence for building codes and environmental certifications.'
      ]
    },
    ctaText: {
      es: 'Arquitectura',
      en: 'Architecture'
    }
  },
  {
    id: 'promotoras',
    title: {
      es: 'Promotoras & Inversores',
      en: 'Developers & Investors'
    },
    subtitle: {
      es: 'Revalorización de activos, CEE A y certificaciones LEED, BREEAM y WELL',
      en: 'Asset value enhancement, EPC A ratings and LEED, BREEAM & WELL certifications'
    },
    benefits: {
      es: [
        'Máxima puntuación en sellos internacionales que atraen inquilinos premium.',
        'Alineamiento con taxonomía verde europea y criterios ESG corporativos.',
        'Minimización de costes operativos (OPEX) futuros y riesgo regulatorio.'
      ],
      en: [
        'Maximum score in international labels attracting tier-one tenants.',
        'Alignment with EU Green Taxonomy and corporate ESG criteria.',
        'Reduction of future operating costs (OPEX) and regulatory exposure.'
      ]
    },
    ctaText: {
      es: 'Promotoras',
      en: 'Developers'
    }
  },
  {
    id: 'consultorias',
    title: {
      es: 'Consultorías en edificación sostenible',
      en: 'Sustainable building consultancies'
    },
    subtitle: {
      es: 'Capacidad de simulación especializada cuando la necesitas',
      en: 'Specialist simulation capacity when you need it'
    },
    benefits: {
      es: [
        'Modelos energéticos y de confort listos para presentar a tus clientes y assessors.',
        'Apoyo en picos de trabajo para LEED, BREEAM, WELL y Passivhaus sin ampliar plantilla.',
        'Análisis de ciclo de vida, CFD y luz natural como servicio técnico de apoyo.'
      ],
      en: [
        'Energy and comfort models ready to present to your clients and assessors.',
        'Support during busy periods for LEED, BREEAM, WELL and Passivhaus without adding headcount.',
        'Life-cycle assessment, CFD and daylight studies as a technical back-office service.'
      ]
    },
    ctaText: {
      es: 'Consultorías',
      en: 'Consultancies'
    }
  },
  {
    id: 'ingenierias',
    title: {
      es: 'Ingenierías',
      en: 'Engineering Firms'
    },
    subtitle: {
      es: 'Dimensionamiento de renovables, cargas térmicas horarias y gemelos digitales',
      en: 'Renewables sizing, dynamic hourly thermal loads and building digital twins'
    },
    benefits: {
      es: [
        'Dimensionamiento técnico-económico de Solar FV, aerotermia y geotermia.',
        'Cálculo dinámico 8.760h de demandas térmicas para evitar sobredimensionamiento.',
        'Calibración de gemelos digitales para rehabilitación con amortización contrastada.'
      ],
      en: [
        'Technical-economic sizing of PV solar, aerothermal and geothermal systems.',
        'Dynamic 8,760h hourly simulation to prevent plant oversizing.',
        'Calibrated digital twins for deep retrofits with validated payback periods.'
      ]
    },
    ctaText: {
      es: 'Ingenierías',
      en: 'Engineering'
    }
  }
];

export interface ValueCard {
  id: string;
  title: LocalizedString;
  shortDesc: LocalizedString;
  detail: LocalizedString;
  highlight: LocalizedString;
}

export const VALUES: ValueCard[] = [
  {
    id: 'rapidez',
    title: {
      es: 'Entregas Rápidas',
      en: 'Fast Delivery'
    },
    shortDesc: {
      es: 'Agilidad en los plazos con máxima calidad asegurada mediante IA y automatización.',
      en: 'Agile turnaround times with guaranteed high quality through AI and automated workflows.'
    },
    detail: {
      es: 'Mi metodología integra herramientas de IA como Claude Pro, Gemini Plus y NotebookLM, combinadas con la automatización de flujos técnicos, lo que permite optimizar y acelerar drásticamente los plazos de entrega garantizando el máximo rigor normativo y físico.',
      en: 'My methodology integrates AI tools such as Claude Pro, Gemini Plus and NotebookLM, combined with technical workflow automation, drastically accelerating delivery times while ensuring maximum physical and regulatory rigor.'
    },
    highlight: {
      es: 'Claude Pro, Gemini Plus y NotebookLM',
      en: 'Claude Pro, Gemini Plus and NotebookLM'
    }
  },
  {
    id: 'experiencia',
    title: {
      es: 'Experiencia Técnica',
      en: 'Technical Experience'
    },
    shortDesc: {
      es: 'Trayectoria sólida en proyectos de éxito contrastado y modelos de alta complejidad.',
      en: 'Solid track record in proven, successful projects and high-complexity simulations.'
    },
    detail: {
      es: '4 años de experiencia técnica especializada en certificación energética de edificios, diseño avanzado de sistemas fotovoltaicos, dimensionamiento de infraestructura eléctrica y gestión integral de proyectos multidisciplinares.',
      en: '4 years of specialized technical experience in building energy certification, advanced photovoltaic system engineering, electrical infrastructure sizing, and multidisciplinary project management.'
    },
    highlight: {
      es: '4 años de experiencia, Residencial & Terciario, Modelos Validados',
      en: '4 years experience, Residential & Commercial, Validated Models'
    }
  },
  {
    id: 'confianza',
    title: {
      es: 'Confianza & Rigor',
      en: 'Trust & Rigour'
    },
    shortDesc: {
      es: 'Relación profesional basada en la transparencia absoluta de cada cálculo.',
      en: 'Professional partnership built on total transparency and auditable data.'
    },
    detail: {
      es: 'Transparencia absoluta en cada cálculo y modelización. Todos los resultados son verificables mediante informes técnicos detallados, modelos 3D abiertos y soporte técnico continuo durante todas las fases del proyecto.',
      en: 'Complete transparency in every calculation and simulation. All results are fully verifiable through detailed technical reports, open 3D model sources, and continuous engineering support across all project stages.'
    },
    highlight: {
      es: 'Resultados auditables, Informes ejecutivos, Soporte continuo',
      en: 'Auditable results, Executive reports, Continuous support'
    }
  }
];

export interface EducationItem {
  institution: string;
  institutionUrl: string;
  items: Array<{
    title: LocalizedString;
    url: string;
  }>;
}

export const EDUCATION_DATA: { upc: EducationItem; upcSchool: EducationItem } = {
  upc: {
    institution: 'Universitat Politècnica de Catalunya - ETSEIB',
    institutionUrl: 'https://www.upc.edu/es',
    items: [
      {
        title: {
          es: 'Máster en Ingeniería de la Energía',
          en: "Master's in Energy Engineering"
        },
        url: 'https://www.upc.edu/es/masteres/ingenieria-de-la-energia'
      },
      {
        title: {
          es: 'Grado en Ingeniería en Tecnologías Industriales (PARS ETSEIB)',
          en: "Bachelor's in Industrial Technologies Engineering"
        },
        url: 'https://www.upc.edu/es/grados/ingenieria-en-tecnologias-industriales-master-universitario-en-ingenieria-industrial-programa-academico-de-recorrido-sucesivo-pars-ingeniero-a-industrial-barcelona-etseib'
      }
    ]
  },
  upcSchool: {
    institution: 'UPC School',
    institutionUrl: 'https://www.talent.upc.edu/esp/',
    items: [
      {
        title: {
          es: 'Microcredencial en IA aplicada a la Construcción',
          en: 'Microcredential in AI Applied to Construction'
        },
        url: 'https://upcschool.upc.edu/esp/estudis/formacio/curs/713902/microcredencial-intelligencia-artificial-aplicada-construccio/'
      },
      {
        title: {
          es: 'Postgrado en Arquitectura Bioclimática y Regenerativa',
          en: 'Postgraduate in Bioclimatic and Regenerative Architecture'
        },
        url: 'https://upcschool.upc.edu/esp/estudis/formacio/curs/326800/postgrau-arquitectura-bioclimatica-regenerativa/?utm_source=6432_Arquitectura_Microsite&utm_medium=cpc&utm_campaign=arquitectura_bioclimatica&gad_source=1&gad_campaignid=23096268866&gbraid=0AAAAAD8l-eoESwPq_e6FaPB01POwUFqqo&gclid=Cj0KCQiAyP3KBhD9ARIsAAJLnnb8gjrc4NsXomlzTO3QhAK8vqxggwo9lnBJuHuIx9Hc5-bzKPzzE7caAibWEALw_wcB'
      }
    ]
  }
};

export interface HeroBenefit {
  id: string;
  title: LocalizedString;
  desc: LocalizedString;
  stat: string;
  statLabel: LocalizedString;
}

export const HERO_BENEFITS: HeroBenefit[] = [
  {
    id: 'datos',
    title: {
      es: 'Decisiones con datos, no con intuición',
      en: 'Data-driven decisions, not intuition'
    },
    desc: {
      es: 'Optimización paramétrica temprana de orientación, envolvente, huecos y protecciones solares.',
      en: 'Early parametric optimization of orientation, envelope, glazing, and solar shading.'
    },
    stat: '10x',
    statLabel: { es: 'Opciones evaluadas', en: 'Options evaluated' }
  },
  {
    id: 'certificaciones',
    title: {
      es: 'Certificaciones sin sorpresas',
      en: 'Certifications without surprises'
    },
    desc: {
      es: 'Máxima solvencia técnica y puntuación asegurada en créditos de energía y confort LEED, BREEAM y WELL.',
      en: 'Maximum technical solvency and points secured in LEED, BREEAM, and WELL energy credits.'
    },
    stat: 'Tier 1',
    statLabel: { es: 'Evidencias certificadas', en: 'Certified evidence' }
  },
  {
    id: 'ahorro',
    title: {
      es: 'Ahorro medido no prometido',
      en: 'Measured savings, not promised'
    },
    desc: {
      es: 'Hasta un 45% de reducción real en demandas térmicas y costes de explotación (OPEX).',
      en: 'Up to 45% verified reduction in thermal demands and operational costs (OPEX).'
    },
    stat: '-45%',
    statLabel: { es: 'Demanda energética', en: 'Energy demand' }
  },
  {
    id: 'normativa',
    title: {
      es: 'Cumplimiento normativo resuelto',
      en: 'Regulatory compliance resolved'
    },
    desc: {
      es: 'Cumplimiento matemático garantizado de CTE DB-HE y CEE para el registro en el ICAEN sin desvíos.',
      en: 'Guaranteed mathematical compliance with building codes and EPC for ICAEN registration.'
    },
    stat: '100%',
    statLabel: { es: 'Cumplimiento', en: 'Compliance' }
  },
  {
    id: 'carbono',
    title: {
      es: 'Huella de carbono bajo control',
      en: 'Carbon footprint under control'
    },
    desc: {
      es: 'Cálculo exhaustivo de carbono embebido (ACV) e integración óptima de generación renovable.',
      en: 'Thorough embodied carbon calculation (LCA) and optimal renewable integration.'
    },
    stat: 'Net-0',
    statLabel: { es: 'Ruta descarbonización', en: 'Decarbonization path' }
  }
];

export interface IndustryBadge {
  name: string;
  category: string;
  description: string;
  descriptionEn: string;
}

export const INDUSTRY_BADGES: IndustryBadge[] = [
  { name: 'EnergyPlus', category: '', description: 'Motor de cálculo dinámico DOE', descriptionEn: 'DOE dynamic simulation engine' },
  { name: 'Radiance', category: '', description: 'Simulación de luz natural y sDA', descriptionEn: 'Daylight simulation and sDA' },
  { name: 'DesignBuilder', category: '', description: 'Interfaz gráfica de simulación térmica', descriptionEn: 'Thermal simulation interface' },
  { name: 'TeKton 3D', category: '', description: 'Cálculo y justificación CTE DB-HE', descriptionEn: 'CTE DB-HE calculation and compliance' },
  { name: 'CYPETHERM HE Plus', category: '', description: 'Certificación oficial CTE y CEE', descriptionEn: 'Official CTE compliance and EPC' },
  { name: 'AutoCAD', category: '', description: 'Diseño arquitectónico y detalle BIM/CAD', descriptionEn: 'Architectural design and BIM/CAD detailing' },
  { name: 'Rhino 3D', category: '', description: 'Modelado 3D de geometrías complejas', descriptionEn: '3D modelling of complex geometry' },
  { name: 'Grasshopper', category: '', description: 'Diseño paramétrico y optimización', descriptionEn: 'Parametric design and optimisation' },
  { name: 'MATLAB', category: '', description: 'Análisis de datos y gráficos de resultados', descriptionEn: 'Data analysis and results plotting' },
  { name: 'One Click LCA', category: '', description: 'Análisis de ciclo de vida y huella de carbono', descriptionEn: 'Life cycle assessment and carbon footprint' }
];

export interface FaqItem {
  id: string;
  category: LocalizedString;
  question: LocalizedString;
  answer: LocalizedString;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'fase-anteproyecto',
    category: { es: 'Fases', en: 'Stages' },
    question: {
      es: '¿En qué fase del proyecto es más rentable la simulación energética?',
      en: 'At what stage is building energy simulation most cost-effective?'
    },
    answer: {
      es: 'En anteproyecto o concurso. Ajustar orientación, compacidad y huecos en fase inicial cuesta cero y reduce hasta un 40% la demanda térmica. También intervengo en proyecto básico, ejecutivo y rehabilitación.',
      en: 'At concept or tender stage. Adjusting massing, orientation, and glazing early costs nothing and saves up to 40% thermal demand. I also intervene during executive design and renovations.'
    }
  },
  {
    id: 'documentacion-necesaria',
    category: { es: 'Datos', en: 'Data' },
    question: {
      es: '¿Qué documentación técnica se necesita para arrancar?',
      en: 'What technical documentation is needed to start?'
    },
    answer: {
      es: 'Planos de arquitectura (DWG o PDF con plantas, alzados y secciones) y ubicación del solar. Si el proyecto está avanzado, sumo memoria de carpinterías, aislamiento e instalaciones.',
      en: 'Architectural drawings (DWG or PDF with plans, elevations, sections) and location. If design is advanced, I add envelope specs and HVAC schematics.'
    }
  },
  {
    id: 'coordinacion-sellos',
    category: { es: 'Sellos', en: 'Labels' },
    question: {
      es: '¿Cómo coordinas las evidencias con el Asesor BREEAM y LEED AP?',
      en: 'How do you coordinate simulation evidence with the BREEAM Assessor and LEED AP?'
    },
    answer: {
      es: 'Colaboro directamente con el Asesor BREEAM y LEED AP, entregando memorias justificativas oficiales, tablas de resultados y modelos nativos validados según estándares USGBC, BRE o IWBI sin fricciones.',
      en: 'I collaborate directly with the BREEAM Assessor and LEED AP, providing official compliance reports, summary tables, and native models compliant with USGBC, BRE, or IWBI standards without friction.'
    }
  },
  {
    id: 'diferencia-cte',
    category: { es: 'Valor', en: 'Value' },
    question: {
      es: '¿Por qué hacer simulación dinámica si ya cumplo el Código Técnico (CTE)?',
      en: 'Why dynamic simulation if the building already meets building codes?'
    },
    answer: {
      es: 'Las herramientas normativas usan promedios estáticos y no detectan sobrecalentamiento real en verano ni disconfort horario. La simulación horaria (8.760 h/año) evita sobredimensionar equipos y garantiza confort real.',
      en: 'Prescriptive tools use static averages and miss summer overheating and hourly discomfort. Dynamic hourly modeling (8,760 hrs/yr) prevents oversized equipment and ensures genuine comfort.'
    }
  },
  {
    id: 'plazos-entrega',
    category: { es: 'Plazos', en: 'Timelines' },
    question: {
      es: '¿Cuáles son los plazos habituales de entrega?',
      en: 'What are the typical delivery timelines?'
    },
    answer: {
      es: 'Las simulaciones energéticas tienen un plazo máximo de 18 días laborables, dependiendo siempre de la tipología, escala y complejidad del proyecto. Para estudios preliminares de anteproyecto o comparativas paramétricas ágiles, las entregas se realizan habitualmente en 5-7 días laborables gracias a mis flujos automatizados.',
      en: 'Energy simulations are completed within a maximum of 18 working days, depending on the project typology, scale, and complexity. For preliminary concept studies or agile parametric comparisons, deliveries typically take 5-7 working days thanks to my automated workflows.'
    }
  }
];

export interface FooterContent {
  customerCare: {
    title: LocalizedString;
    desc: LocalizedString;
    badge: LocalizedString;
    trustBullets: {
      es: string[];
      en: string[];
    };
  };
  ourStory: {
    title: LocalizedString;
    desc: LocalizedString;
  };
}

export const FOOTER_CONTENT: FooterContent = {
  customerCare: {
    title: {
      es: 'Atención al Cliente & Asesoría Técnica',
      en: 'Customer Care & Tech Support'
    },
    desc: {
      es: 'Soporte técnico directo y cercano para tu proyecto.',
      en: 'Direct technical support and guidance for your project.'
    },
    badge: {
      es: 'Asesoría Técnica',
      en: 'Technical Support'
    },
    trustBullets: {
      es: [
        'Hablas siempre con la ingeniera que hace los cálculos',
        'Propuesta con alcance, plazo y precio cerrados',
        'Modelos y resultados abiertos, listos para el assessor',
        'Acompañamiento hasta la certificación final'
      ],
      en: [
        'You always talk to the engineer doing the calculations',
        'Proposal with fixed scope, timeline and price',
        'Open models and results, ready for the assessor',
        'Support through to final certification'
      ]
    }
  },
  ourStory: {
    title: {
      es: 'Nuestra Historia, Elirbea',
      en: 'Our Story, Elirbea'
    },
    desc: {
      es: 'Elirbea nace de la confluencia entre la ingeniería industrial rigurosa, la arquitectura bioclimática y la analítica computacional avanzada. Con 4 años de experiencia técnica modelizando activos singulares, fundé Elirbea para ofrecer una herramienta de precisión matemática: simular antes de construir para diseñar los edificios del mañana.',
      en: 'Elirbea was founded at the crossroads of rigorous industrial engineering, bioclimatic architecture, and advanced computational analytics. With 4 years of specialized technical experience, I founded Elirbea to equip teams with mathematical precision: simulate before you build to shape the cities of tomorrow.'
    }
  }
};
