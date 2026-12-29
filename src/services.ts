import type { LocalizedString } from './content';

export type ServiceSymbol = 'bioclimatic' | 'certification' | 'twin' | 'renewables' | 'carbon';

export interface ServicePoint {
  /** Bold lead of the point. */
  lead: LocalizedString;
  rest: LocalizedString;
}

export interface Service {
  id: string;
  symbol: ServiceSymbol;
  name: LocalizedString;
  phase: LocalizedString;
  /** **Double asterisks** mark bold text. */
  description: LocalizedString;
  points: ServicePoint[];
  /** Standards and credits the service covers (plain strings are the same in both languages). */
  appliesTo: Array<string | LocalizedString>;
  image: string;
  imageAlt: LocalizedString;
  /** Attribution for third-party photos. */
  credit?: string;
  /** Shown on hover instead of revealing the photo's own colour. */
  hoverImage?: string;
}

const L = (es: string, en: string): LocalizedString => ({ es, en });

export const SERVICES: Service[] = [
  {
    id: 'diseno-bioclimatico',
    symbol: 'bioclimatic',
    name: L('Diseño bioclimático paramétrico', 'Parametric bioclimatic design'),
    phase: L('Anteproyecto y proyecto básico', 'Concept and schematic design'),
    description: L(
      'Se simulan y comparan cientos de opciones antes de cerrar el proyecto, para elegir con datos la solución que mejor funciona. Las estrategias pasivas van primero: menos demanda, más confort e instalaciones más pequeñas. Así se diseñan casas pasivas eficientes que pueden optar a la certificación Passivhaus.',
      'Hundreds of options are simulated and compared before the design is fixed, so the best-performing solution is chosen with data. Passive strategies come first: lower demand, more comfort and smaller systems. The result is efficient passive houses that can apply for Passivhaus certification.',
    ),
    points: [
      { lead: L('Optimización paramétrica', 'Parametric optimisation'), rest: L('de forma, orientación y huecos', 'of form, orientation and openings') },
      { lead: L('Diseño pasivo', 'Passive design'), rest: L('control solar, inercia y enfriamiento nocturno', 'solar control, thermal mass and night cooling') },
      { lead: L('Luz natural anual', 'Annual daylight'), rest: L('y análisis de sombras', 'and shading analysis') },
      { lead: L('Ventilación natural', 'Natural ventilation'), rest: L('y confort pasivo', 'and passive comfort') },
    ],
    appliesTo: ['Passivhaus', 'BREEAM Ene 01, Hea 01', 'LEED EQ Daylight', 'WELL L06, T01'],
    image: 'images/web/casa-bioclimatica.jpg',
    imageAlt: L('Vivienda bioclimática con cubierta verde, placas solares e invernadero', 'Bioclimatic house with green roof, solar panels and sunspace'),
  },
  {
    id: 'certificacion',
    symbol: 'certification',
    name: L('Certificación internacional: créditos de energía', 'International certification: energy credits'),
    phase: L('Proyecto y fin de obra', 'Design and completion'),
    description: L(
      'Simulación para LEED, BREEAM y WELL, centrada en los créditos de energía que más puntúan. El modelo se adapta al alcance de cada certificación: edificio completo en **Nueva construcción**; envolvente, zonas comunes e instalaciones centrales en **Core & Shell**; iluminación, climatización y confort en **Diseño interior**.',
      'Simulation for LEED, BREEAM and WELL, focused on the energy credits that score the most. The model adapts to the scope of each certification: the whole building in **New Construction**; envelope, common areas and central systems in **Core & Shell**; lighting, HVAC and comfort in **Interior Design**.',
    ),
    points: [
      { lead: L('Modelización energética', 'Energy modelling'), rest: L('para los créditos clave', 'for the key credits') },
      { lead: L('Créditos de luz natural', 'Daylight credits'), rest: L('y confort térmico', 'and thermal comfort') },
      { lead: L('CFD', 'CFD'), rest: L('de flujo de aire y ventilación natural', 'of airflow and natural ventilation') },
      { lead: L('Documentación', 'Documentation'), rest: L('lista para el assessor', 'ready for the assessor') },
    ],
    appliesTo: ['LEED v4.1 / v5 Optimize Energy Performance', 'BREEAM Ene 01, Hea 04', 'WELL T01, A06'],
    image: 'images/web/atrio-oficinas.jpg',
    imageAlt: L('Atrio de oficinas con lucernario', 'Office atrium with rooflight'),
  },
  {
    id: 'rehabilitacion',
    symbol: 'twin',
    name: L('Rehabilitación energética con gemelo digital', 'Energy retrofit with a digital twin'),
    phase: L('Edificios existentes', 'Existing buildings'),
    description: L(
      'Un gemelo digital del edificio existente, calibrado con consumos reales, muestra a la propiedad en qué medidas invertir, en qué orden y cuándo se amortiza cada una. Decisiones respaldadas por cifras que aceptan financiadores y organismos de ayudas.',
      'A digital twin of the existing building, calibrated with real consumption, shows the owner which measures to invest in, in what order and when each one pays back. Decisions backed by figures that lenders and grant bodies accept.',
    ),
    points: [
      { lead: L('Diagnóstico energético', 'Energy audit'), rest: L('y escenarios de mejora', 'and improvement scenarios') },
      { lead: L('Gemelo digital calibrado', 'Calibrated digital twin'), rest: L('con datos reales', 'with real data') },
      { lead: L('Paquetes de medidas', 'Packages of measures'), rest: L('de envolvente, instalaciones y control', 'for envelope, systems and controls') },
      { lead: L('Ahorro, CAPEX y OPEX', 'Savings, CAPEX and OPEX'), rest: L('y periodo de retorno', 'and payback') },
    ],
    appliesTo: ['BREEAM En Uso / Rehabilitación', 'LEED O+M', 'EnerPHit', L('Ayudas y subvenciones', 'Grants and subsidies')],
    image: 'images/web/maqueta-barcelona-detalle.jpg',
    hoverImage: 'images/web/maqueta-barcelona-color.jpg',
    imageAlt: L('Maqueta urbana de Barcelona', 'Urban model of Barcelona'),
  },
  {
    id: 'renovables',
    symbol: 'renewables',
    name: L('Instalaciones renovables', 'Renewable systems'),
    phase: L('Viabilidad y proyecto', 'Feasibility and design'),
    description: L(
      'Renovables dimensionadas con la demanda horaria real del edificio, no con ratios genéricos. Ves la cobertura, el autoconsumo y el retorno de cada opción antes de invertir, y recibes el proyecto listo para licitar.',
      'Renewables sized with the building’s real hourly demand, not generic ratios. You see the coverage, self-consumption and payback of each option before investing, and receive a design ready to tender.',
    ),
    points: [
      { lead: L('Solar fotovoltaica', 'Solar PV'), rest: L('y autoconsumo', 'and self-consumption') },
      { lead: L('Aerotermia', 'Air-source heat pumps'), rest: L('', '') },
      { lead: L('Geotermia y biomasa', 'Geothermal and biomass'), rest: L('', '') },
      { lead: L('Sistemas híbridos', 'Hybrid systems'), rest: L('y soluciones singulares', 'and bespoke solutions') },
    ],
    appliesTo: ['CTE DB-HE 4 / HE 5', 'BREEAM Ene 04', 'LEED Renewable Energy'],
    image: 'images/web/fotovoltaica-cubierta.jpg',
    imageAlt: L('Placas fotovoltaicas en la cubierta de un edificio de oficinas', 'Solar panels on an office building roof'),
  },
  {
    id: 'huella-carbono',
    symbol: 'carbon',
    name: L('Huella de carbono y análisis de ciclo de vida', 'Carbon footprint and life-cycle assessment'),
    phase: L('Proyecto y materiales', 'Design and materials'),
    description: L(
      'Carbono embebido cuantificado por etapas, partidas de mayor impacto identificadas y alternativas bajas en carbono comparadas: una ruta clara para cumplir objetivos de carbono y créditos de ACV.',
      'Embodied carbon quantified by stage, the highest-impact items identified and low-carbon alternatives compared: a clear route to carbon targets and LCA credits.',
    ),
    points: [
      { lead: L('ACV del edificio', 'Whole-building LCA'), rest: L('y carbono embebido', 'and embodied carbon') },
      { lead: L('Comparativa', 'Comparison'), rest: L('de soluciones constructivas', 'of construction solutions') },
      { lead: L('Materiales sostenibles', 'Sustainable materials'), rest: L('y soluciones para la circularidad', 'and solutions for circularity') },
      { lead: L('Trazabilidad', 'Traceability'), rest: L('de DAP / EPD', 'of EPDs') },
    ],
    appliesTo: ['BREEAM Mat 01', 'LEED Building Life-Cycle Impact Reduction', 'Level(s)'],
    image: 'images/proyectos/atom-modulo.jpg',
    imageAlt: L('Módulo prefabricado de madera ATOM Modular', 'ATOM Modular prefabricated timber module'),
  },
];
