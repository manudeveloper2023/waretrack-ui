import { Routes } from '@angular/router';
import { PageLayout } from './layout/page-layout/page-layout';
import { ItemAll } from './pages/item-all/item-all';
import { ItemDelete } from './pages/item-delete/item-delete';
import { ItemCreate } from './pages/item-create/item-create';

export const routes: Routes = [
  {
    path: '',
    component: PageLayout,
    children: [
      {
        path: 'index',
        component: ItemAll,
      },
      {
        path: 'delete',
        component: ItemDelete,
      },
      {
        path: 'create',
        component: ItemCreate,
      },
    ],
  },
];
