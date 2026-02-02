import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'collection/:id',
    loadComponent: () => import('./features/collections/collection-movies-list/collection-movies-list.component')
      .then(m => m.CollectionMoviesListComponent)
  },
  {
    path: 'collections',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/collections/collections.component')
          .then(m => m.CollectionsComponent)
      },
      {
        path: 'create',
        loadComponent: () => import('./features/collections/collections-create/collections-create.component')
          .then(m => m.CollectionsCreateComponent)
      }
    ]
  },
  {
    path: 'search',
    loadComponent: () => import('./features/search/search.component')
      .then(m => m.SearchComponent)
  },
  {
    path: '**',
    redirectTo: '/search',
    pathMatch: 'full'
  },
];
