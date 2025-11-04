
export type Product = {
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
};


export const productos: Product[] = [
  {
    name: 'Manzanas Fuji',
    price: 1200,
    image: 'https://freshmate.cl/cdn/shop/files/manzanas_fuji_en_bowl_de_madera_21_11zon.webp?v=1724716431',
    description: 'Crujientes y dulces, cultivadas en el Valle del Maule.',
    category: 'Frutas'
  },
  {
    name: 'Naranjas Valencia',
    price: 1000,
    image: 'https://www.frutamare.com/wp-content/uploads/2020/05/naranja-valencia-late.jpg',
    description: 'Jugosas y ricas en vitamina C. Ideales para zumos.',
    category: 'Frutas'
  },
  {
    name: 'Plátanos Cavendish',
    price: 800,
    image: 'https://st3.depositphotos.com/1020804/19000/i/450/depositphotos_190006620-stock-photo-banana-bunch-on-the-wooden.jpg',
    description: 'Ricos en potasio y vitaminas. El snack perfecto.',
    category: 'Frutas'
  },
  {
    name: 'Zanahorias Orgánicas',
    price: 900,
    image: 'https://organicocr.store/wp-content/uploads/2018/04/zanahoria.jpg',
    description: 'Cultivadas sin pesticidas en O\'Higgins. Ricas en vitamina A.',
    category: 'Verduras'
  },
  {
    name: 'Espinacas Frescas',
    price: 700,
    image: 'https://i.blogs.es/10d3c5/espinacas-rec/1366_2000.jpg',
    description: 'Cultivadas orgánicamente, ideales para ensaladas.',
    category: 'Verduras'
  },
  {
    name: 'Pimientos Tricolores',
    price: 1500,
    image: 'https://www.lavanguardia.com/files/og_thumbnail/uploads/2019/02/14/5e99838b8c8e4.jpeg',
    description: 'Ricos en antioxidantes y vitaminas. Ideales para salteados.',
    category: 'Verduras'
  }
];