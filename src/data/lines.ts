export interface Customer {
  id: string;
  name: string;
}

export interface ExtruderLine {
  id: string;
  name: string;
  customers: Customer[];
}

export const extruderLines: ExtruderLine[] = [
  {
    id: 'line1',
    name: 'Line One',
    customers: [
      { id: 'catalina', name: 'Catalina' },
      { id: 'glanbia', name: 'Glanbia' },
      { id: 'yumi', name: 'Yumi' },
    ],
  },
  {
    id: 'line2',
    name: 'Line Two',
    customers: [
      { id: 'grande', name: 'Grande' },
      { id: 'glanbia', name: 'Glanbia' },
    ],
  },
];