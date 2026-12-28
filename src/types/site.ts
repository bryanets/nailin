export type ModalidadId = 'teleconsulta' | 'domicilio';

export type IconName =
  | 'video'
  | 'home'
  | 'heart'
  | 'check-square'
  | 'users'
  | 'thermometer'
  | 'smile'
  | 'briefcase'
  | 'shield-check'
  | 'clock'
  | 'calendar'
  | 'phone'
  | 'mail'
  | 'linkedin'
  | 'facebook'
  | 'card'
  | 'check-circle'
  | 'qr'
  | 'arrow-right'
  | 'close'
  | 'leaf-cross';

export interface Servicio {
  id: ModalidadId;
  titulo: string;
  descripcion: string;
  badge: string;
  duracion: string;
  cobertura: string;
  nota?: string;
  tarifa: number;
  ctaLabel: string;
  icon: Extract<IconName, 'video' | 'home'>;
  acento: 'sage' | 'terracotta';
}

export interface MotivoConsulta {
  titulo: string;
  descripcion: string;
  icon: Extract<
    IconName,
    'heart' | 'check-square' | 'users' | 'thermometer' | 'smile' | 'briefcase'
  >;
}

export interface Entregable {
  numero: number;
  titulo: string;
  descripcion: string;
  destacado?: boolean;
  strongText?: string;
}

export interface CuentaBancaria {
  banco: string;
  tipo: string;
  numero: string;
  cci?: string;
}

export interface DiaAgenda {
  shortLabel: string;
  fullLabel: string;
}

export interface HorarioAgenda {
  label: string;
  disponible: boolean;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SiteConfig {
  brandTitle: string;
  nombreProfesional: string;
  especialidad: string;
  subtitulo: string;
  cmp: string;
  experiencia: string;
  email: string;
  linkedin: string;
  facebook: string;
  whatsappParts: readonly string[];
  navLinks: readonly NavLink[];
  description: string;
}
