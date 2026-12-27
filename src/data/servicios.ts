import type {
  CuentaBancaria,
  DiaAgenda,
  Entregable,
  HorarioAgenda,
  MotivoConsulta,
  Servicio,
} from '@app-types/site';

export const servicios: Servicio[] = [
  {
    id: 'teleconsulta',
    titulo: 'Teleconsulta (Virtual)',
    descripcion:
      'Atención médica por videollamada desde la comodidad de tu hogar. Ideal para seguimiento, lectura de resultados y orientación médica.',
    badge: 'Agenda en línea',
    duracion: '35 minutos',
    cobertura: 'Todo el Perú',
    tarifa: 80,
    ctaLabel: 'Ver horarios',
    icon: 'video',
    acento: 'sage',
  },
  {
    id: 'domicilio',
    titulo: 'Atención a domicilio',
    descripcion:
      'Evaluación médica completa y examen físico en consulta o en la comodidad de tu domicilio.',
    badge: 'A coordinación',
    duracion: '45 minutos',
    cobertura: 'Lince, Jesús María, San Isidro, Miraflores',
    nota: '* Consulte disponibilidad para su distrito.',
    tarifa: 150,
    ctaLabel: 'Coordinar visita',
    icon: 'home',
    acento: 'terracotta',
  },
];

export const motivosConsulta: MotivoConsulta[] = [
  {
    titulo: 'Enfermedades crónicas',
    descripcion:
      'Control y seguimiento de hipertensión arterial, diabetes, dislipidemias, entre otros.',
    icon: 'heart',
  },
  {
    titulo: 'Chequeos preventivos',
    descripcion:
      'Evaluación preventiva e interpretación clara de tus análisis de laboratorio.',
    icon: 'check-square',
  },
  {
    titulo: 'Adulto y adulto mayor',
    descripcion:
      'Atención integral pensada en cada etapa de la vida con calidez y acompañamiento.',
    icon: 'users',
  },
  {
    titulo: 'Cuadros agudos comunes',
    descripcion:
      'Manejo oportuno de infecciones respiratorias, digestivas, urinarias, entre otros.',
    icon: 'thermometer',
  },
  {
    titulo: 'Salud familiar y prevención',
    descripcion:
      'Orientación en estilos de vida saludables, bienestar y prevención de riesgos.',
    icon: 'smile',
  },
  {
    titulo: 'Salud ocupacional',
    descripcion:
      'Evaluación y orientación enfocada en tu bienestar dentro del entorno laboral.',
    icon: 'briefcase',
  },
];

export const entregablesConsulta: Entregable[] = [
  {
    numero: 1,
    titulo: 'Evaluación médica integral y personalizada',
    descripcion:
      'Tiempo real para escuchar tus síntomas, antecedentes y resolver tus inquietudes.',
  },
  {
    numero: 2,
    titulo: 'Receta médica digital y/o física',
    descripcion:
      'Emitida con firma y sello colegiado (CMP N.° 78552) para tu tranquilidad.',
  },
  {
    numero: 3,
    titulo: 'Orden de exámenes auxiliares',
    descripcion:
      'En caso corresponda, con las indicaciones claras para tus análisis o estudios.',
  },
  {
    numero: 4,
    titulo: 'Resumen de indicaciones y plan de cuidado',
    descripcion:
      'Pasos claros, dosis y recomendaciones prácticas para tu día a día.',
  },
  {
    numero: 5,
    titulo: 'Seguimiento breve por WhatsApp',
    descripcion: 'Resolución de dudas sobre tu tratamiento hasta',
    strongText: '48 horas después de la consulta.',
    destacado: true,
  },
];

export const cuentasBancarias: CuentaBancaria[] = [
  {
    banco: 'BBVA',
    tipo: 'Ahorros S/',
    numero: '0011-0235-0201339667',
  },
  {
    banco: 'BCP',
    tipo: 'Ahorros S/',
    numero: '19113119566085',
  },
  {
    banco: 'Interbank',
    tipo: 'Ahorros S/',
    numero: '8983516960240',
  },
];

export const diasEjemplo: DiaAgenda[] = [
  { shortLabel: 'Lun 28', fullLabel: 'Lun 28 Dic' },
  { shortLabel: 'Mar 29', fullLabel: 'Mar 29 Dic' },
  { shortLabel: 'Mié 30', fullLabel: 'Mié 30 Dic' },
];

export const horariosEjemplo: HorarioAgenda[] = [
  { label: '09:00 a. m.', disponible: true },
  { label: '10:30 a. m.', disponible: true },
  { label: '04:00 p. m.', disponible: true },
  { label: '05:00 p. m.', disponible: true },
  { label: '06:00 p. m.', disponible: true },
  { label: '07:00 p. m.', disponible: false },
];
