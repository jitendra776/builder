import { Component, signal, computed } from '@angular/core';

interface Product {
  id: number;
  name: string;
  image: string;
  pricePerUnit: string;
  quantity: string;
  total: string;
}

@Component({
  selector: 'app-basket',
  imports: [],
  templateUrl: './basket.html',
  styleUrl: './basket.css',
})
export class Basket {
  protected readonly products = signal<Product[]>([
    {
      id: 1,
      name: 'Heirloom tomato',
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/7a911281216730610da4379cabbfadda91bd9500?width=320',
      pricePerUnit: '$5.99 / lb',
      quantity: '1 lb',
      total: '$5.99',
    },
    {
      id: 2,
      name: 'Organic ginger',
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/a04b21e05537ca2f0d50f55a399af787f7686f08?width=320',
      pricePerUnit: '$12.99 / lb',
      quantity: '0.5 lb',
      total: '$6.50',
    },
    {
      id: 3,
      name: 'Sweet onion',
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/559bc1505ab89f5785642e55ca27bfadf59f528c?width=320',
      pricePerUnit: '$2.99 / lb',
      quantity: '5 lb',
      total: '$14.95',
    },
  ]);

  protected readonly subtotal = computed(() => '$27.44');
  protected readonly shipping = computed(() => '$3.99');
  protected readonly tax = computed(() => '$2.00');
  protected readonly total = computed(() => '$33.43');
}
