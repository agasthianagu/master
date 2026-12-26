import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OurallproductsRoutingModule } from './ourallproducts-routing.module';
import { OurallproductsComponent } from './ourallproducts.component';
import { DashboardModule } from "../dashboard/dashboard.module";
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    OurallproductsComponent
  ],
  imports: [
    CommonModule,
    OurallproductsRoutingModule,
    DashboardModule,
    FormsModule
]
})
export class OurallproductsModule { }
