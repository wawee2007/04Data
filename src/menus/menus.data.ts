export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราหมู',
    shop: 'ครัวแม่โจ้',
    category: 'rice',
    price: 50,
    spicyLevel: 3,
  },
  {
    id: 2,
    name: 'ข้าวผัดไก่',
    shop: 'ครัวแม่โจ้',
    category: 'rice',
    price: 45,
    spicyLevel: 0,
  },
  {
    id: 3,
    name: 'ก๋วยเตี๋ยวหมู',
    shop: 'ก๋วยเตี๋ยวลุง',
    category: 'noodle',
    price: 50,
    spicyLevel: 1,
  },
  {
    id: 4,
    name: 'ผัดไทย',
    shop: 'ผัดไทยคุณยาย',
    category: 'noodle',
    price: 60,
    spicyLevel: 1,
  },
  {
    id: 5,
    name: 'ชาเย็น',
    shop: 'เครื่องดื่มสด',
    category: 'drink',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 6,
    name: 'กาแฟเย็น',
    shop: 'เครื่องดื่มสด',
    category: 'drink',
    price: 45,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'บัวลอย',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 40,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'เฉาก๊วย',
    shop: 'ร้านขนมหวาน',
    category: 'dessert',
    price: 25,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'ข้าวซอยไก่',
    shop: 'อาหารเหนือ',
    category: 'rice',
    price: 70,
    spicyLevel: 2,
  },
  {
    id: 10,
    name: 'ข้าวมันไก่',
    shop: 'ครัวอิ่มอร่อย',
    category: 'rice',
    price: 55,
    spicyLevel: 0,
  },
];