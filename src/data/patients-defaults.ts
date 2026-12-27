import type { Paciente } from '@app-types/patients';

export const PATIENTS_STORAGE_KEY = 'dra_nailin_patients_v1';

// Los pacientes y sus historias clínicas se gestionan desde Firebase Firestore.
export const DEFAULT_PATIENTS: Paciente[] = [];
