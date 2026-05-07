import { Item } from '../types';

// ============================================
// MOCK DATA — Semana 02
// Dominio: Empresa de Seguridad Privada
// REQUISITO: mínimo 10 items
// ============================================

export const GUARDS: Item[] = [
  {
    id: '1',
    name: 'Alexander Pierce',
    rank: 'Supervisor',
    assignedTo: 'Tech Tower HQ',
    status: 'active',
    experienceYears: 8,
    radioChannel: 'SEC-01',
  },
  {
    id: '2',
    name: 'Elena Fisher',
    rank: 'Senior Guard',
    assignedTo: 'Global Bank City',
    status: 'active',
    experienceYears: 5,
    radioChannel: 'SEC-02',
  },
  {
    id: '3',
    name: 'Marcus Holloway',
    rank: 'Junior Guard',
    assignedTo: 'Port Terminal South',
    status: 'on-break',
    experienceYears: 2,
    radioChannel: 'SEC-05',
  },
  {
    id: '4',
    name: 'Sarah Connor',
    rank: 'Patrol Lead',
    assignedTo: 'Cyberdyne Systems',
    status: 'emergency',
    experienceYears: 12,
    radioChannel: 'SEC-ALPHA',
  },
  {
    id: '5',
    name: 'Leon Kennedy',
    rank: 'Senior Guard',
    assignedTo: 'Raccoon Plaza',
    status: 'inactive',
    experienceYears: 6,
    radioChannel: 'N/A',
  },
  {
    id: '6',
    name: 'Jill Valentine',
    rank: 'Supervisor',
    assignedTo: 'BioLab Corp',
    status: 'active',
    experienceYears: 10,
    radioChannel: 'SEC-03',
  },
  {
    id: '7',
    name: 'Joel Miller',
    rank: 'Junior Guard',
    assignedTo: 'Safe Zone Residential',
    status: 'active',
    experienceYears: 3,
    radioChannel: 'SEC-09',
  },
  {
    id: '8',
    name: 'Arthur Morgan',
    rank: 'Patrol Lead',
    assignedTo: 'Ironwood Estate',
    status: 'on-break',
    experienceYears: 15,
    radioChannel: 'SEC-04',
  },
  {
    id: '9',
    name: 'Sam Fisher',
    rank: 'Senior Guard',
    assignedTo: 'Government Annex',
    status: 'active',
    experienceYears: 20,
    radioChannel: 'SEC-NIGHT',
  },
  {
    id: '10',
    name: 'Lara Croft',
    rank: 'Senior Guard',
    assignedTo: 'National Museum',
    status: 'active',
    experienceYears: 7,
    radioChannel: 'SEC-07',
  },
];

// Mantenemos esta exportación por si el código base del instructor 
// busca específicamente la variable 'ITEMS'
export const ITEMS = GUARDS;