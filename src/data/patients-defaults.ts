import type { Paciente } from '@app-types/patients';

export const PATIENTS_STORAGE_KEY = 'dra_nailin_patients_demo_v1';

export const DEFAULT_PATIENTS: Paciente[] = [
  {
    id: 'PAC-101',
    nombre: 'Lucía Fernández',
    edad: 34,
    dni: '46891234',
    telefono: '987654321',
    correo: 'lucia.fernandez@correo.com',
    alergias: ['Penicilina'],
    antecedentes: ['Rinitis alérgica'],
    historial: [
      {
        id: 'NOT-1',
        fecha: '2026-12-18',
        modalidad: 'Teleconsulta',
        motivo: 'Control de cuadro respiratorio leve',
        notas:
          'Paciente refiere congestión nasal y odinofagia leve de 3 días de evolución. Afebril, buena tolerancia oral, sin disnea ni signos de alarma.',
        indicaciones:
          'Hidratación abundante, lavados nasales con solución salina cada 8 h, paracetamol 500 mg condicional a malestar. Reevaluar si aparece fiebre persistente.',
        proximoControl: '2026-12-28',
      },
      {
        id: 'NOT-2',
        fecha: '2026-10-04',
        modalidad: 'Teleconsulta',
        motivo: 'Revisión de chequeo preventivo anual',
        notas:
          'Hemograma, glucosa en ayunas y perfil lipídico dentro de rangos normales. Vitamina D ligeramente baja (24 ng/mL).',
        indicaciones:
          'Mantener alimentación balanceada y actividad física 150 min/sem. Suplementación de vitamina D3 por 8 semanas.',
      },
    ],
  },
  {
    id: 'PAC-102',
    nombre: 'Carlos Mendoza',
    edad: 58,
    dni: '09451278',
    telefono: '954123654',
    correo: 'carlos.mendoza@correo.com',
    alergias: [],
    antecedentes: ['Hipertensión arterial', 'Dislipidemia'],
    historial: [
      {
        id: 'NOT-3',
        fecha: '2026-12-10',
        modalidad: 'Teleconsulta',
        motivo: 'Control mensual de presión arterial',
        notas:
          'Trae registro domiciliario de PA en rango 124/78 a 130/82 mmHg. Buena adherencia al tratamiento, sin mareos ni cefalea.',
        indicaciones:
          'Continuar losartán 50 mg/día y atorvastatina 20 mg noche. Reducir consumo de sodio y caminar 30 min diarios.',
        proximoControl: '2027-01-10',
      },
      {
        id: 'NOT-4',
        fecha: '2026-11-08',
        modalidad: 'Seguimiento',
        motivo: 'Ajuste de dosis y lectura de perfil lipídico',
        notas:
          'LDL descendió de 158 a 112 mg/dL. Sin mialgias ni intolerancia a estatina.',
        indicaciones:
          'Mantener esquema actual y repetir perfil lipídico en 3 meses.',
      },
    ],
  },
  {
    id: 'PAC-103',
    nombre: 'Andrea Quispe',
    edad: 29,
    dni: '72348901',
    telefono: '998112233',
    correo: 'andrea.quispe@correo.com',
    alergias: ['AINEs (ibuprofeno)'],
    antecedentes: ['Gastritis crónica'],
    historial: [
      {
        id: 'NOT-5',
        fecha: '2026-12-20',
        modalidad: 'A domicilio',
        motivo: 'Epigastralgia y malestar digestivo',
        notas:
          'Dolor urente en epigastrio postprandial de 5 días tras estrés laboral y consumo frecuente de café. Abdomen blando, depresible, sin signos de irritación peritoneal.',
        indicaciones:
          'Dieta blanda por 7 días, evitar café, ají y cítricos. Omeprazol 20 mg en ayunas por 14 días.',
        proximoControl: '2026-12-29',
      },
    ],
  },
  {
    id: 'PAC-104',
    nombre: 'Rosa Huamán',
    edad: 71,
    dni: '06547821',
    telefono: '941223344',
    correo: 'rosa.huaman@correo.com',
    alergias: [],
    antecedentes: ['Diabetes mellitus tipo 2', 'Artrosis de rodilla'],
    historial: [
      {
        id: 'NOT-6',
        fecha: '2026-12-02',
        modalidad: 'A domicilio',
        motivo: 'Evaluación integral de adulto mayor',
        notas:
          'Glicemia capilar en ayunas 118 mg/dL. Buena movilidad asistida en casa. Se orientó a la familia sobre prevención de caídas e hidratación.',
        indicaciones:
          'Continuar metformina 850 mg con almuerzo y cena. Ejercicios suaves de fortalecimiento de cuádriceps.',
        proximoControl: '2027-01-05',
      },
    ],
  },
];
