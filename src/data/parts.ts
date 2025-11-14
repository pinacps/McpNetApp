export type Part = {
  id: string;
  code: string;
  name: string;
  stock: number;
};

export type PartRequestItem = Part & {
  quantity: number;
};

export const MOCK_PARTS: Part[] = [
  { id: '1', code: 'PT-001', name: 'Disjuntor 20A', stock: 18 },
  { id: '2', code: 'PT-002', name: 'Cabo PP 2x2,5mm', stock: 120 },
  { id: '3', code: 'PT-003', name: 'Tomada 220V', stock: 55 },
  { id: '4', code: 'PT-004', name: 'Lâmpada LED 12W', stock: 200 },
  { id: '5', code: 'PT-005', name: 'Parafuso 3/16', stock: 450 },
  { id: '6', code: 'PT-006', name: 'Conector RJ45', stock: 320 }
];

