import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'Green Energy Solutions, Palakkad, Kerala | Solar & LED Lighting',
    loadChildren: () =>
      import('./dashboard/dashboard.module').then(
        (module) => module.DashboardModule
      ),
    data: {
      layout: 'show',
      title: 'dashboard',
      index: 1,
    },
  },

  {
    path: 'ourproducts',
    title: 'Our Focus | Green Energy Solutions, Palakkad',
    loadChildren: () =>
      import('./ourproducts/ourproducts.module').then(
        (module) => module.OurproductsModule
      ),
    data: {
      layout: 'show',
      title: 'dashboard',
      index: 2,
    },
  },

  {
    path: 'ourallproducts',
    title: 'Solar and DC Lighting Products | Green Energy Solutions, Palakkad',
    loadChildren: () =>
      import('./ourallproducts/ourallproducts.module').then(
        (module) => module.OurallproductsModule
      ),
    data: {
      layout: 'show',
      title: 'ourallproducts',
      index: 2,
    },
  },

  {
    path: 'aboutus',
    title: 'About Us | Green Energy Solutions, Palakkad',
    loadChildren: () =>
      import('./aboutus/aboutus.module').then((module) => module.AboutusModule),
    data: {
      layout: 'show',
      title: 'dashboard',
      index: 3,
    },
  },

  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top',
      anchorScrolling: 'enabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
