import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Basket } from './basket/basket';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'basket', component: Basket },
];
