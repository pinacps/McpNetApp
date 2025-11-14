export type ServiceType = {
  id: string;
  code: string;
  description: string;
};

export type TimeEntryItem = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  durationHours: number;
  serviceType: ServiceType;
  notes?: string;
};

export const SERVICE_TYPES: ServiceType[] = [
  { id: '1', code: 'EL-001', description: 'Instalação elétrica' },
  { id: '2', code: 'EL-002', description: 'Manutenção preventiva' },
  { id: '3', code: 'EL-003', description: 'Manutenção corretiva' },
  { id: '4', code: 'TI-010', description: 'Configuração de rede' },
  { id: '5', code: 'TI-011', description: 'Suporte técnico remoto' },
  { id: '6', code: 'CL-005', description: 'Limpeza interna de equipamentos' }
];

export const MOCK_TIME_ENTRIES: TimeEntryItem[] = [
  {
    id: 'TE-001',
    date: '2025-01-03',
    startTime: '08:00',
    endTime: '12:00',
    durationHours: 4,
    serviceType: SERVICE_TYPES[1],
    notes: 'Verificação completa do quadro elétrico.'
  },
  {
    id: 'TE-002',
    date: '2025-01-04',
    startTime: '13:30',
    endTime: '17:00',
    durationHours: 3.5,
    serviceType: SERVICE_TYPES[3]
  }
];

