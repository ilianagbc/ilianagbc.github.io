import type { LocalizedString } from './content';

export interface ProjectFact {
  label: LocalizedString;
  value: LocalizedString;
}

export interface ProjectKpi {
  value: string;
  unit?: string;
  label: LocalizedString;
  note?: LocalizedString;
}

export interface ProjectImage {
  /** Path under public/, without leading slash. */
  src: string;
  caption: LocalizedString;
  /** Show the whole image (drawings, charts) instead of filling the frame. */
  contain?: boolean;
  /** Dense chart: larger thumbnail, and pannable at reading size when zoomed on a phone. */
  chart?: boolean;
}

export interface ProjectBarChart {
  title: LocalizedString;
  unit: LocalizedString;
  decimals: number;
  bars: Array<{ label: LocalizedString; value: number }>;
  note?: LocalizedString;
}

export interface ProjectBlock {
  title: LocalizedString;
  text: LocalizedString;
}

export interface Project {
  id: string;
  title: string;
  subtitle: LocalizedString;
  year: number;
  location: LocalizedString;
  tags: LocalizedString[];
  cover: string;
  intro: LocalizedString;
  facts: ProjectFact[];
  kpis: ProjectKpi[];
  sections: Array<{ heading: LocalizedString; blocks: ProjectBlock[]; imagesTitle?: LocalizedString; images?: ProjectImage[]; charts?: ProjectBarChart[] }>;
  credits?: LocalizedString;
}

const L = (es: string, en: string): LocalizedString => ({ es, en });

export const PROJECTS: Project[] = [
  {
    id: 'casa-vuel',
    title: 'Casa VUEL',
    subtitle: L(
      'Vivienda unifamiliar de entramado ligero de madera',
      'Light timber-frame single-family house',
    ),
    year: 2026,
    location: L('Sant Cugat del Vallès, Barcelona', 'Sant Cugat del Vallès, Barcelona'),
    tags: [L('Passivhaus', 'Passivhaus'), L('WELL Residential', 'WELL Residential'), L('Gemelo digital', 'Digital twin')],
    cover: 'images/proyectos/vuel-sur-dia.jpg',
    intro: L(
      'Casa VUEL se organiza en dos volúmenes rectangulares desplazados. La planta baja acoge la vida diaria y se abre al jardín a través de una galería acristalada orientada a sur; la planta alta contiene tres dormitorios. El proyecto incorpora principios Passivhaus y criterios WELL Residential: ganancia solar en invierno, protección solar en verano, ventilación cruzada natural y una envolvente de altas prestaciones.',
      'Casa VUEL is organised into two offset rectangular volumes. The ground floor holds daily life and opens onto the garden through a south-facing glazed gallery; the upper floor contains three bedrooms. The project incorporates Passivhaus principles and WELL Residential criteria: winter solar gain, summer solar shading, natural cross-ventilation and a high-performance envelope.',
    ),
    facts: [
      { label: L('Parcela', 'Plot'), value: L('712 m²', '712 m²') },
      { label: L('Superficie', 'Floor area'), value: L('240 m²', '240 m²') },
      { label: L('Ocupación', 'Occupancy'), value: L('4 personas', '4 people') },
      { label: L('Plantas', 'Storeys'), value: L('2', '2') },
      { label: L('Simulación', 'Simulation'), value: L('Anual, 8.760 h', 'Annual, 8,760 h') },
      { label: L('Herramienta', 'Tool'), value: L('DesignBuilder v2025.1.1, MATLAB, One Click LCA', 'DesignBuilder v2025.1.1, MATLAB, One Click LCA') },
    ],
    kpis: [
      { value: '3,12', unit: 'kWh/m²a', label: L('Demanda de calefacción', 'Heating demand'), note: L('Passivhaus Classic ≤ 15', 'Passivhaus Classic ≤ 15') },
      { value: '11,27', unit: 'kWh/m²a', label: L('Demanda de refrigeración', 'Cooling demand'), note: L('Passivhaus Classic ≤ 16', 'Passivhaus Classic ≤ 16') },
      { value: '41,33', unit: 'kWh/m²a', label: L('Energía primaria renovable', 'Renewable primary energy'), note: L('Passivhaus Classic ≤ 60', 'Passivhaus Classic ≤ 60') },
      { value: '53 %', label: L('Generación FV autoconsumida', 'PV generation self-consumed'), note: L('4.428 kWh/año generados', '4,428 kWh/yr generated') },
    ],
    sections: [
      {
        heading: L('Arquitectura bioclimática', 'Bioclimatic architecture'),
        blocks: [],
        images: [
          { src: 'images/proyectos/vuel-sur-noche.jpg', caption: L('Fachada sur de noche', 'South façade at night') },
          { src: 'images/proyectos/vuel-norte-dia.jpg', caption: L('Fachada norte con celosía vegetal', 'North façade with planted screen') },
          { src: 'images/proyectos/vuel-norte-noche.jpg', caption: L('Fachada norte de noche', 'North façade at night') },
          { src: 'images/proyectos/vuel-interior.jpg', caption: L('Salón, comedor y cocina', 'Living, dining and kitchen') },
          { src: 'images/proyectos/vuel-galeria-verano.jpg', caption: L('Galería en verano', 'Gallery in summer') },
          { src: 'images/proyectos/vuel-galeria-invierno.jpg', caption: L('Galería en invierno', 'Gallery in winter') },
          { src: 'images/proyectos/vuel-planta-baja.jpg', caption: L('Planta baja', 'Ground floor') , contain: true },
          { src: 'images/proyectos/vuel-planta-primera.jpg', caption: L('Planta primera', 'First floor') , contain: true },
        ],
      },
      {
        heading: L('El gemelo digital como herramienta de diseño', 'The digital twin as a design tool'),
        blocks: [
          {
            title: L('Diseño paramétrico', 'Parametric design'),
            text: L(
              'El gemelo digital se integra en un proceso de diseño bioclimático paramétrico: se parametrizan geometría, orientación, sombreamiento y uso para evaluar de forma iterativa la respuesta ambiental y energética del edificio. Reproduce la envolvente y su entorno inmediato.',
              'The digital twin is integrated into a parametric bioclimatic design process: geometry, orientation, shading and usage are parametrised to iteratively assess the building’s environmental and energy response. It reproduces the envelope and its immediate surroundings.',
            ),
          },
          {
            title: L('Ventilación y CFD', 'Ventilation and CFD'),
            text: L(
              'Análisis CFD del movimiento del aire, la ventilación nocturna y, en invierno, la transferencia de calor de la galería a la vivienda. Apertura efectiva del 10 %, ventilación natural a partir de 24 °C y enfriamiento nocturno de 23:00 a 07:00.',
              'CFD analyses of air movement, night-time ventilation and, in winter, heat transfer from the gallery to the dwelling. 10 % effective opening, natural ventilation above 24 °C and night purge from 23:00 to 07:00.',
            ),
          },
        ],
        images: [
          { src: 'images/proyectos/vuel-gemelo-digital.jpg', caption: L('Gemelo digital, DesignBuilder v2025.1.1', 'Digital twin, DesignBuilder v2025.1.1') , contain: true },
          { src: 'images/proyectos/vuel-sol-verano.jpg', caption: L('Sol de verano: voladizo, lamas y vegetación caduca bloquean la radiación alta', 'Summer sun: overhang, louvres and deciduous planting block high-angle radiation') , contain: true },
          { src: 'images/proyectos/vuel-sol-invierno.jpg', caption: L('Sol de invierno: la radiación baja entra y aporta ganancias solares', 'Winter sun: low-angle radiation enters and provides solar gains') , contain: true },
          { src: 'images/proyectos/vuel-ventilacion-nocturna.jpg', caption: L('Ventilación nocturna controlada por temperatura', 'Temperature-controlled night ventilation') , contain: true },
          { src: 'images/proyectos/vuel-colchon-termico.jpg', caption: L('La galería como colchón térmico', 'The gallery as a thermal buffer') , contain: true },
        ],
      },
      {
        heading: L('Resultados: Passivhaus y WELL Residential', 'Results: Passivhaus and WELL Residential'),
        blocks: [
          {
            title: L('Confort de los ocupantes', 'Occupant comfort'),
            text: L(
              'Ventilación controlada por demanda y sistema de climatización para el control de temperatura y humedad, verificados con CO₂, temperatura y humedad a lo largo del año y en los solsticios.',
              'Demand-controlled ventilation and HVAC for temperature and humidity control, verified through CO₂, temperature and humidity over the year and at the solstices.',
            ),
          },
          {
            title: L('Balance eléctrico', 'Electricity balance'),
            text: L(
              'Consumo anual de 6.233 kWh. La fotovoltaica genera 4.428 kWh/año, de los que se autoconsumen 2.347 kWh (cobertura del 37,7 % de la demanda). Se importan 3.885 kWh y quedan 2.080 kWh de excedente.',
              'Annual consumption of 6,233 kWh. PV generates 4,428 kWh/yr, of which 2,347 kWh are self-consumed (37.7 % of demand). 3,885 kWh are imported and 2,080 kWh are surplus.',
            ),
          },
        ],
        imagesTitle: L('Gráficos de resultados, MATLAB', 'Results charts, MATLAB'),
        images: [
          { src: 'images/proyectos/vuel-matlab-co2.jpg', caption: L('CO₂ y ventilación mecánica por estancia, semana de control (8–14 de diciembre)', 'CO₂ and mechanical ventilation by room, control week (8–14 December)'), contain: true, chart: true },
          { src: 'images/proyectos/vuel-matlab-temperatura-humedad.jpg', caption: L('Temperatura y humedad relativa a lo largo del año', 'Temperature and relative humidity over the year'), contain: true, chart: true },
          { src: 'images/proyectos/vuel-matlab-solsticio-verano.jpg', caption: L('Solsticio de verano, 21 de junio: temperatura operativa, ocupación y refrigeración', 'Summer solstice, 21 June: operative temperature, occupancy and cooling'), contain: true, chart: true },
          { src: 'images/proyectos/vuel-matlab-solsticio-invierno.jpg', caption: L('Solsticio de invierno, 21 de diciembre: temperatura operativa, ocupación y calefacción', 'Winter solstice, 21 December: operative temperature, occupancy and heating'), contain: true, chart: true },
          { src: 'images/proyectos/vuel-matlab-proteccion-solar.jpg', caption: L('Protección solar y apertura de ventanas en los dormitorios, año completo', 'Solar shading and window opening in the bedrooms, full year'), contain: true, chart: true },
          { src: 'images/proyectos/vuel-matlab-galeria-salon.jpg', caption: L('Galería conectada al salón-comedor-cocina, tres días de invierno', 'Gallery connected to the living, dining and kitchen area, three winter days'), contain: true, chart: true },
        ],
      },
      {
        heading: L('Huella de carbono: One Click LCA', 'Carbon footprint: One Click LCA'),
        blocks: [
          {
            title: L('Ciclo de vida completo', 'Whole life cycle'),
            text: L(
              '580 kg CO₂e/m², 139 t CO₂e en 60 años, según EN 15978 y la metodología Level(s).',
              '580 kg CO₂e/m², 139 t CO₂e over 60 years, following EN 15978 and the Level(s) methodology.',
            ),
          },
          {
            title: L('Carbono embebido y circularidad', 'Embodied carbon and circularity'),
            text: L(
              'Carbono embebido de 246 kg CO₂e/m², clase A. Circularidad global del 37 %, entre entrada de recursos y recuperación.',
              'Embodied carbon of 246 kg CO₂e/m², class A. Overall circularity of 37 %, combining resource input and recovery.',
            ),
          },
        ],
        charts: [
          {
            title: L('Emisiones por fase del ciclo de vida', 'Emissions by life-cycle stage'),
            unit: L('Toneladas de CO₂e en 60 años', 'Tonnes of CO₂e over 60 years'),
            decimals: 2,
            bars: [
              { label: L('B6 Energía de uso', 'B6 Operational energy'), value: 68.1 },
              { label: L('C1–C4 Fin de vida', 'C1–C4 End of life'), value: 55.4 },
              { label: L('B4–B5 Sustituciones', 'B4–B5 Replacements'), value: 10.3 },
              { label: L('A5 Construcción', 'A5 Construction'), value: 3.33 },
              { label: L('B7 Consumo de agua', 'B7 Water use'), value: 2.15 },
              { label: L('A4 Transporte', 'A4 Transport'), value: 0.72 },
            ],
            note: L(
              'A1–A3: −0,76 t CO₂e con balance biogénico. No implica ausencia de emisiones en la fabricación de los materiales.',
              'A1–A3: −0.76 t CO₂e with biogenic balance. This does not mean material manufacturing is emission-free.',
            ),
          },
          {
            title: L('Materiales con mayor impacto', 'Highest-impact materials'),
            unit: L('Toneladas de CO₂e en fabricación, A1–A3', 'Tonnes of CO₂e in manufacturing, A1–A3'),
            decimals: 1,
            bars: [
              { label: L('Hormigón armado', 'Reinforced concrete'), value: 9 },
              { label: L('Acristalamiento de control solar', 'Solar-control glazing'), value: 4.2 },
              { label: L('Paneles fotovoltaicos', 'PV panels'), value: 3.6 },
              { label: L('Mortero de reparación', 'Repair mortar'), value: 3.1 },
              { label: L('Madera contralaminada (CLT)', 'Cross-laminated timber (CLT)'), value: 2.8 },
            ],
            note: L(
              '44,0 t CO₂e en materiales; estos cinco grupos suponen el 51,7 %.',
              '44.0 t CO₂e in materials; these five groups account for 51.7 %.',
            ),
          },
        ],
      },
    ],
    credits: L(
      'Arquitectura: Andrés Riccioli (ARCA Arquitectura). Simulación energética: Elirbea.',
      'Architecture: Andrés Riccioli (ARCA Arquitectura). Energy simulation: Elirbea.',
    ),
  },
  {
    id: 'atom-modular',
    title: 'ATOM Modular',
    subtitle: L(
      'Módulo prefabricado de madera preparado para el clima',
      'Climate-ready prefabricated timber module',
    ),
    year: 2026,
    location: L('Cuatro escenarios de clima extremo', 'Four extreme-climate scenarios'),
    tags: [L('Gemelo digital', 'Digital twin'), L('Calibración', 'Calibration'), L('Diseño pasivo', 'Passive design')],
    cover: 'images/proyectos/atom-modulo.jpg',
    intro: L(
      'Módulo prefabricado de madera de 22 m² para emergencias climáticas, estudiado con los datos climáticos horarios y el consumo de referencia facilitados por el fabricante, ATOM Modular. El gemelo digital se calibró primero con la mejor configuración global de ATOM (MOD0013) y después se usó para optimizar el módulo y diseñar dos kits pasivos, Calor y Frío, para cuatro escenarios de clima extremo.',
      'A 22 m² prefabricated timber module for climate emergencies, studied with the hourly climate data and reference energy use supplied by the manufacturer, ATOM Modular. The digital twin was first calibrated against ATOM’s best global configuration (MOD0013), then used to optimise the module and design two passive kits, Heat and Cold, for four extreme-climate scenarios.',
    ),
    facts: [
      { label: L('Superficie', 'Floor area'), value: L('22 m², 4 ocupantes', '22 m², 4 occupants') },
      { label: L('Escenarios', 'Scenarios'), value: L('Calor costero, calor interior, calor húmedo, ola de frío', 'Coastal heat, inland heat, humid heat, cold wave') },
      { label: L('Pico exterior', 'Peak outdoor'), value: L('40,1 °C (ola de calor costera)', '40.1 °C (coastal heatwave)') },
      { label: L('Datos de partida', 'Input data'), value: L('Temperaturas medidas del fabricante y consumo MOD0013', 'Measured manufacturer temperatures and MOD0013 energy use') },
      { label: L('Simulación', 'Simulation'), value: L('Horaria, 168 h por escenario', 'Hourly, 168 h per scenario') },
      { label: L('Herramienta', 'Tool'), value: L('DesignBuilder / EnergyPlus', 'DesignBuilder / EnergyPlus') },
    ],
    kpis: [
      { value: '−20', unit: '%', label: L('Refrigeración con el Kit Calor', 'Cooling with the Heat Kit'), note: L('frente a MOD0013 calibrado, en los 3 climas cálidos', 'vs calibrated MOD0013, all 3 heat climates') },
      { value: '100', unit: '%', label: L('Horas en confort en olas de calor', 'Comfort hours in heatwaves'), note: L('25,6 °C operativa, 55 % HR, PPD ≈ 5 %', '25.6 °C operative, 55 % RH, PPD ≈ 5 %') },
      { value: '0', unit: 'kWh', label: L('Calefacción con el Kit Frío', 'Heating with the Cold Kit'), note: L('22,6 °C operativa media en la ola de frío', '22.6 °C mean operative in the cold wave') },
      { value: '−1.388', unit: '€', label: L('Coste por módulo', 'Cost per module'), note: L('frente a MOD0013, fracción reutilizable 0,77 vs 0,68', 'vs MOD0013, reusable fraction 0.77 vs 0.68') },
    ],
    sections: [
      {
        heading: L('Calibración del gemelo digital', 'Digital twin calibration'),
        blocks: [
          {
            title: L('Desviación máxima ±1,3 %', 'Maximum deviation ±1.3 %'),
            text: L(
              'Antes de probar ningún cambio de diseño, el modelo reproduce la referencia del fabricante: ±1,3 % de desviación en refrigeración en los tres climas cálidos y 33,6 kWh/semana en la ola de frío, igual que MOD0013.',
              'Before any design change is tested, the model reproduces the manufacturer’s reference: ±1.3 % deviation in cooling across the three heat climates and 33.6 kWh/week in the cold wave, matching MOD0013.',
            ),
          },
          {
            title: L('Lo que reveló la calibración', 'What calibration revealed'),
            text: L(
              'Un archivo climático propio por escenario, verificado hora a hora. Se corrigió una confusión entre absortancia solar y térmica en los acabados (solar 0,2, térmica 0,9), se llevó el aire exterior a través del modelo de climatización (HR interior estable del 55 %) y se separó por estación el control de las persianas.',
              'One custom weather file per scenario, checked hour by hour. A solar vs thermal absorptance mix-up in the finishes was corrected (solar 0.2, thermal 0.9), fresh air was routed through the HVAC model (indoor RH settles at 55 %) and the blind control was separated by season.',
            ),
          },
        ],
        images: [
          { src: 'images/proyectos/atom-gemelo-digital.jpg', caption: L('Gemelo digital, DesignBuilder / EnergyPlus', 'Digital twin, DesignBuilder / EnergyPlus') , contain: true },
          { src: 'images/proyectos/atom-ola-calor.jpg', caption: L('Semana de ola de calor costera: clima del fabricante y respuesta interior', 'Coastal heatwave week: manufacturer climate in, indoor response out') , contain: true },
          { src: 'images/proyectos/atom-calibracion.jpg', caption: L('Energía de refrigeración: referencia ATOM frente al gemelo digital', 'Cooling energy: ATOM reference vs digital twin') , contain: true },
        ],
      },
      {
        heading: L('Optimización: dos kits, un mismo chasis', 'Optimisation: two kits, one chassis'),
        blocks: [
          {
            title: L('Kit Calor', 'Heat Kit'),
            text: L(
              'Acabado claro (absortancia 0,2), vidrio de control solar y persianas exteriores automáticas.',
              'Light finish (absorptance 0.2), solar-control glazing and automatic exterior blinds.',
            ),
          },
          {
            title: L('Kit Frío', 'Cold Kit'),
            text: L(
              'Vidrio bajo emisivo (g 0,50) y persianas abiertas de día y cerradas de noche.',
              'Low-e glazing (g 0.50) with blinds open by day and closed at night.',
            ),
          },
          {
            title: L('Base común', 'Common base'),
            text: L(
              'CLT, 24 cm de celulosa (U 0,162) y recuperación de calor entálpica. La envolvente sola ahorra un 2–4 %; la recuperación entálpica hace el resto, sobre todo recuperando humedad en climas costeros y húmedos.',
              'CLT, 24 cm cellulose (U 0.162) and enthalpy heat recovery. The envelope alone saves 2–4 %; enthalpy recovery does the rest, mostly recovering moisture in coastal and humid climates.',
            ),
          },
          {
            title: L('Del modelo al módulo real', 'From model to real module'),
            text: L(
              'Prototipo con el Kit Calor, monitorización de temperatura, humedad, CO₂ y energía, y recalibración del gemelo con datos medidos.',
              'Prototype with the Heat Kit, monitoring of temperature, humidity, CO₂ and energy, and recalibration of the twin with measured data.',
            ),
          },
        ],
        images: [
          { src: 'images/proyectos/atom-refrigeracion-pasos.jpg', caption: L('Refrigeración por semana de ola de calor, paso a paso', 'Cooling per heatwave week, step by step') , contain: true },
          { src: 'images/proyectos/atom-recuperacion.jpg', caption: L('Qué recupera la recuperación de calor', 'What the heat recovery recovers') , contain: true },
        ],
      },
    ],
    credits: L('Fabricante: ATOM Modular. Simulación energética: Elirbea.', 'Manufacturer: ATOM Modular. Energy simulation: Elirbea.'),
  },
];
