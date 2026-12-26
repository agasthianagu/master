import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { AboutComponent } from './about/about.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DirectComponent } from './direct/direct.component';
import { FinderComponent } from './finder/finder.component';
import { HeaderComponent } from './header/header.component';
import { HeroComponent } from './hero/hero.component';

@NgModule({
  declarations: [AboutComponent, DirectComponent, FinderComponent, HeaderComponent, HeroComponent],
  imports: [SharedModule, DashboardRoutingModule],
})
export class DashboardModule {}
