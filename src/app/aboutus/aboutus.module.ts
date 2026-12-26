import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutusRoutingModule } from './aboutus-routing.module';
import { AboutusComponent } from './aboutus.component';
import { DashboardModule } from "../dashboard/dashboard.module";


@NgModule({
  declarations: [
    AboutusComponent,
  ],
  imports: [
    CommonModule,
    AboutusRoutingModule,
    DashboardModule
]
})
export class AboutusModule { }
