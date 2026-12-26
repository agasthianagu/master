import { NgModule } from '@angular/core';

import { OurallproductsRoutingModule } from './ourallproducts-routing.module';
import { OurallproductsComponent } from './ourallproducts.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    OurallproductsComponent,
    ProductDetailComponent
  ],
  imports: [SharedModule, OurallproductsRoutingModule]
})
export class OurallproductsModule { }
