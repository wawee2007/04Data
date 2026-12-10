
export interface Equipment {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS 80D',
    type: 'camera',
    status: 'available',
    pricePerDay: 300,
    year: 2560,
  },
  {
    id: 2,
    name: 'Sony A6400',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 400,
    year: 2562,
  },
  {
    id: 3,
    name: 'MacBook Air M1',
    type: 'laptop',
    status: 'available',
    pricePerDay: 500,
    year: 2563,
  },
  {
    id: 4,
    name: 'Dell Latitude',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 250,
    year: 2561,
  },
  {
    id: 5,
    name: 'Temperature Sensor',
    type: 'sensor',
    status: 'available',
    pricePerDay: 50,
    year: 2564,
  },
  {
    id: 6,
    name: 'Humidity Sensor',
    type: 'sensor',
    status: 'borrowed',
    pricePerDay: 60,
    year: 2565,
  },
  {
    id: 7,
    name: 'Epson Projector',
    type: 'projector',
    status: 'available',
    pricePerDay: 200,
    year: 2559,
  },
  {
    id: 8,
    name: 'BenQ Projector',
    type: 'projector',
    status: 'repair',
    pricePerDay: 180,
    year: 2560,
  },
  {
    id: 9,
    name: 'Nikon D5600',
    type: 'camera',
    status: 'available',
    pricePerDay: 350,
    year: 2566,
  },
  {
    id: 10,
    name: 'Lenovo ThinkPad',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 300,
    year: 2567,
  },
];
