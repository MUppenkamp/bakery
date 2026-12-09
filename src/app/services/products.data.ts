import { Product, ProductTag } from '../types/product.types';

/**
 * Current products to buy
 */
export const products: Product[] = [
  {
    id: '1',
    name: 'Hefe-Dinkelbrot',
    price: 3.5,
    costPrice: 1.5,
    imageUrl: '/products/hefe-dinkelbrot.jpg',
    tags: [ProductTag.Bread, ProductTag.Gluten, ProductTag.Vegan, ProductTag.Yeast],
    category: 'Brot',
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Sauerteig-Dinkelbrot',
    price: 4.5,
    costPrice: 1.5,
    imageUrl: '/products/sauerteig-dinkelbrot.jpg',
    tags: [ProductTag.Bread, ProductTag.Gluten, ProductTag.Vegan, ProductTag.Sourdough],
    category: 'Brot',
  },
  {
    id: '3',
    name: 'Dinkel-Baguette',
    price: 2.5,
    costPrice: 1.5,
    imageUrl: '/products/dinkel-baguette.jpg',
    tags: [ProductTag.Bread, ProductTag.Gluten, ProductTag.Vegan, ProductTag.Yeast],
    category: 'Brot',
  },
  {
    id: '4',
    name: "Oma's Geburtstagtorte",
    price: 0,
    costPrice: 0,
    imageUrl: '/products/omas-geburtstagstorte.jpg',
    tags: [ProductTag.Cake, ProductTag.Gluten, ProductTag.Vegetarian],
    category: 'Kuchen und Torten',
  },
  {
    id: '5',
    name: 'Erdbeer-Sahne-Torte',
    price: 0,
    costPrice: 0,
    imageUrl: '/products/erdbeer-sahne-torte.jpg',
    tags: [ProductTag.Cake, ProductTag.Gluten, ProductTag.Vegetarian],
    category: 'Kuchen und Torten',
  },
  {
    id: '6',
    name: 'Käsekuchen',
    price: 0,
    costPrice: 0,
    imageUrl: '/products/käsekuchen.jpg',
    tags: [ProductTag.Cake, ProductTag.Gluten, ProductTag.Vegetarian],
    category: 'Kuchen und Torten',
  },
];
