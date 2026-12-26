import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OurproductsRoutingModule } from './ourproducts-routing.module';
import { OurproductsComponent } from './ourproducts.component';
import { DashboardModule } from "../dashboard/dashboard.module";


@NgModule({
  declarations: [
    OurproductsComponent
  ],
  imports: [
    CommonModule,
    OurproductsRoutingModule,
    DashboardModule
]
})
export class OurproductsModule { }
