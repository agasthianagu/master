import { NgModule } from '@angular/core';

import { OurproductsRoutingModule } from './ourproducts-routing.module';
import { OurproductsComponent } from './ourproducts.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    OurproductsComponent
  ],
  imports: [SharedModule, OurproductsRoutingModule]
})
export class OurproductsModule { }
