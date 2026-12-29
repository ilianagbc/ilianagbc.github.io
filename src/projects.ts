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
}

export interface ProjectBarChart {
  kind: 'bars';
  unit: string;
  bars: Array<{ label: LocalizedString; value: number }>;
}

/** Temperatures in °C over time. */
export interface ProjectLineChart {
  kind: 'lines';
  /** Read out by screen readers. */
  summary: LocalizedString;
  xDomain: [number, number];
  xTicks: Array<{ at: number; label: LocalizedString }>;
  yTicks: number[];
  band?: { from: number; to: number; label: LocalizedString };
  /** Values sampled from `start` every `step`; `labelAt` is [x, °C]. */
  series: Array<{ label: LocalizedString; tone: 'ink' | 'green' | 'grey'; start: number; step: number; values: number[]; labelAt: [number, number] }>;
}

export interface ProjectResult {
  title: LocalizedString;
  text: LocalizedString;
  source: string;
  chart: ProjectLineChart | ProjectBarChart;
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
  sections: Array<{ heading: LocalizedString; blocks: ProjectBlock[]; images?: ProjectImage[]; results?: ProjectResult[] }>;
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
        heading: L('Resultados', 'Results'),
        blocks: [],
        // Curves traced from the MATLAB figures of the project portfolio (≈ ±0.5 °C).
        results: [
          {
            title: L('Confort estable todo el año', 'Steady comfort all year round'),
            text: L('El interior se mantiene en torno a 20–25 °C mientras el exterior cambia con las estaciones.', 'Indoors stays around 20–25 °C while the outdoors follows the seasons.'),
            source: 'MATLAB',
            chart: {
              kind: 'lines',
              summary: L('Temperatura media semanal a lo largo del año: interior en torno a 20–25 °C, exterior entre 7 y 27 °C.', 'Weekly mean temperature over the year: indoors around 20–25 °C, outdoors between 7 and 27 °C.'),
              xDomain: [0, 365],
              xTicks: [
                { at: 0, label: L('Ene', 'Jan') },
                { at: 31, label: L('Feb', 'Feb') },
                { at: 59, label: L('Mar', 'Mar') },
                { at: 90, label: L('Abr', 'Apr') },
                { at: 120, label: L('May', 'May') },
                { at: 151, label: L('Jun', 'Jun') },
                { at: 181, label: L('Jul', 'Jul') },
                { at: 212, label: L('Ago', 'Aug') },
                { at: 243, label: L('Sep', 'Sep') },
                { at: 273, label: L('Oct', 'Oct') },
                { at: 304, label: L('Nov', 'Nov') },
                { at: 334, label: L('Dic', 'Dec') },
              ],
              yTicks: [0, 10, 20, 30],
              band: { from: 20, to: 25, label: L('Confort 20–25 °C', 'Comfort 20–25 °C') },
              series: [
                { label: L('Exterior', 'Outdoors'), tone: 'grey', start: 3.5, step: 365 / 52, labelAt: [75, 6], values: [7.8, 7.1, 8.1, 7.9, 8.6, 9.9, 10.1, 9.1, 10.1, 11.0, 10.3, 10.5, 11.1, 11.5, 14.8, 14.1, 15.3, 16.2, 16.3, 19.7, 19.4, 18.0, 22.4, 21.2, 22.2, 24.4, 24.4, 23.8, 27.0, 24.8, 25.6, 25.0, 21.9, 24.3, 22.6, 21.6, 23.0, 21.8, 17.0, 19.5, 18.9, 18.8, 15.4, 13.8, 11.9, 11.7, 13.3, 9.9, 7.3, 10.4, 10.4, 7.0] },
                { label: L('Interior', 'Indoors'), tone: 'ink', start: 3.5, step: 365 / 52, labelAt: [50, 23.2], values: [20.2, 20.8, 20.1, 20.4, 21.3, 21.4, 22.0, 21.7, 20.9, 20.8, 21.0, 21.2, 21.7, 21.6, 22.3, 22.8, 23.3, 23.7, 23.6, 24.0, 24.4, 24.2, 24.8, 24.7, 24.7, 25.3, 25.3, 25.4, 25.4, 25.4, 25.3, 25.2, 25.1, 25.3, 25.0, 24.7, 24.6, 24.5, 23.9, 24.1, 24.2, 23.7, 23.2, 22.6, 22.3, 22.0, 21.8, 21.3, 20.7, 20.7, 20.8, 20.4] },
              ],
            },
          },
          {
            title: L('La galería, captador solar en invierno', 'The gallery, a winter solar collector'),
            text: L('En un día de invierno la galería alcanza 33 °C con 15 °C en el exterior y cede calor al salón.', 'On a winter day the gallery reaches 33 °C with 15 °C outdoors and passes heat to the living room.'),
            source: 'MATLAB',
            chart: {
              kind: 'lines',
              summary: L('Temperatura en un día de invierno: la galería llega a 33 °C, el salón se mantiene entre 21 y 23 °C y el exterior va de 3 a 15 °C.', 'Temperature on a winter day: the gallery reaches 33 °C, the living room stays between 21 and 23 °C and outdoors ranges from 3 to 15 °C.'),
              xDomain: [1, 24],
              xTicks: [
                { at: 1, label: L('1 h', '1:00') },
                { at: 6, label: L('6 h', '6:00') },
                { at: 12, label: L('12 h', '12:00') },
                { at: 18, label: L('18 h', '18:00') },
                { at: 24, label: L('24 h', '24:00') },
              ],
              yTicks: [0, 10, 20, 30, 40],
              series: [
                { label: L('Exterior', 'Outdoors'), tone: 'grey', start: 1, step: 1, labelAt: [15.3, 5.5], values: [5.5, 4.4, 3.7, 3.7, 3.7, 3.5, 3.1, 3.3, 5.4, 8.0, 10.3, 12.3, 13.4, 14.4, 14.7, 14.7, 14.1, 12.6, 10.8, 8.6, 7.2, 5.5, 4.9, 4.9] },
                { label: L('Salón', 'Living room'), tone: 'ink', start: 1, step: 1, labelAt: [15.3, 16.6], values: [21.4, 21.4, 21.1, 20.8, 20.8, 20.8, 20.8, 20.8, 20.8, 21.2, 21.7, 22.3, 22.7, 23.2, 23.2, 23.2, 23.2, 22.7, 22.6, 22.6, 22.2, 22.0, 22.0, 22.0] },
                { label: L('Galería', 'Gallery'), tone: 'green', start: 1, step: 1, labelAt: [14.6, 35.5], values: [24.4, 24.1, 23.8, 23.4, 23.2, 22.7, 22.5, 22.6, 23.5, 25.6, 27.9, 30.2, 32.3, 33.3, 33.2, 32.3, 30.4, 28.2, 26.9, 25.7, 24.8, 23.9, 23.3, 22.9] },
              ],
            },
          },
          {
            title: L('139 t CO₂e en 60 años', '139 t CO₂e over 60 years'),
            text: L('Ciclo de vida completo, con balance biogénico. Carbono embebido de 246 kg CO₂e/m², clase A.', 'Whole life cycle, with biogenic balance. Embodied carbon of 246 kg CO₂e/m², class A.'),
            source: 'One Click LCA',
            chart: {
              kind: 'bars',
              unit: 't CO₂e',
              bars: [
                { label: L('Energía de uso', 'Operational energy'), value: 68.1 },
                { label: L('Fin de vida', 'End of life'), value: 55.4 },
                { label: L('Sustituciones', 'Replacements'), value: 10.3 },
                // A1–A3 (−0.76) + A4 (0.72) + A5 (3.33) + B7 (2.15)
                { label: L('Resto de fases', 'Other stages'), value: 5.44 },
              ],
            },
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
