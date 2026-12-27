export type ConsultaModalidad = 'Teleconsulta' | 'A domicilio' | 'Seguimiento';

export interface NotaClinica {
  id: string;
  fecha: string;
  modalidad: ConsultaModalidad;
  motivo: string;
  notas: string;
  indicaciones: string;
  proximoControl?: string;
}

export interface Paciente {
  id: string;
  nombre: string;
  edad: number;
  dni: string;
  telefono: string;
  correo: string;
  alergias: string[];
  antecedentes: string[];
  historial: NotaClinica[];
}
