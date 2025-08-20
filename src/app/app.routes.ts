import { Routes } from '@angular/router';
import { DefaultPageComponent } from './user-view/views/default-page/default-page.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/user',
    pathMatch: 'full',
  },
  {
    path: 'user',
    component: DefaultPageComponent,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./user-view/views/home/home.component').then(
            (c) => c.HomeComponent
          ),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./user-view/views/contact-us/contact-us.component').then(
            (c) => c.ContactUsComponent
          ),
      },
    ],
  },
  {
    path: 'admin',
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        loadComponent: () =>
          import('./admin-view/views/home/home.component').then(
            (c) => c.HomeComponent
          ),
      },
    ],
  },
];
