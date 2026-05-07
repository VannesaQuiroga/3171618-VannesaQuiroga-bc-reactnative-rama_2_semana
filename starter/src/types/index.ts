// ============================================
// TYPES — Semana 02
// Dominio: Empresa de Seguridad Privada
// ============================================

/**
 * Categorías de estado para el personal o activos
 */
export type ItemStatus = 'active' | 'on-break' | 'emergency' | 'inactive';

/**
 * Rangos o niveles de acceso
 */
export type SecurityRank = 'Junior Guard' | 'Senior Guard' | 'Supervisor' | 'Patrol Lead';

export interface Item {
  id: string;
  /** Nombre completo del guardia */
  name: string;
  
  /** Rango jerárquico dentro de la empresa */
  rank: SecurityRank;
  
  /** Cliente o sitio al que está asignado actualmente */
  assignedTo: string;
  
  /** Estado actual de disponibilidad */
  status: ItemStatus;
  
  /** Nivel de riesgo del sitio asignado (0-100) o años de experiencia */
  experienceYears: number;

  /** Identificador de radio o contacto */
  radioChannel: string;
}