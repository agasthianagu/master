import { NgModule } from '@angular/core';

import { AboutusRoutingModule } from './aboutus-routing.module';
import { AboutusComponent } from './aboutus.component';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    AboutusComponent,
  ],
  imports: [SharedModule, AboutusRoutingModule]
})
export class AboutusModule { }
