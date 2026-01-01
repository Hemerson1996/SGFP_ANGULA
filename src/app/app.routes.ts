import { Routes } from '@angular/router';
import {CategoriaList} from './features/categorias/pages/list/categoria-list/categoria-list';

export const routes: Routes = [
  {path: 'categorias', loadChildren:()=>import('./features/categorias/categorias.routes').then(r=>r.CATEGORIAS_ROUTES)},
  {path:'lista-compras',loadChildren:()=>import('./features/Lista-Compras/ListaCompras.routes').then(r=>r.CATEGORIAS_ROUTES)}
];
