import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OurallproductsComponent } from './ourallproducts.component';

const routes: Routes = [
    {
      path: '',
      component: OurallproductsComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OurallproductsRoutingModule { }
