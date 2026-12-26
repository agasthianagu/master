import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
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
    loadChildren: () =>
      import('./aboutus/aboutus.module').then((module) => module.AboutusModule),
    data: {
      layout: 'show',
      title: 'dashboard',
      index: 3,
    },
  },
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
