import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'restaurant-listing', pathMatch: 'full' },
  {
    path: 'restaurant-listing',
    loadChildren: () =>
      import('./restaurant-listing/restaurant-listing-module').then(
        (m) => m.RestaurantListingModule
      ),
  },
];
