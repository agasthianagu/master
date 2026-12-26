import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { HeaderComponent } from './header/header.component';
import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { ProductsComponent } from './products/products.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { WhatsappFloatComponent } from './whatsapp-float/whatsapp-float.component';
import { NavbarComponent } from './navbar/navbar.component';


@NgModule({
  declarations: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    ProductsComponent,
    ContactComponent,
    FooterComponent,
    WhatsappFloatComponent,
    NavbarComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ],
  exports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    ProductsComponent,
    ContactComponent,
    FooterComponent,
    WhatsappFloatComponent,
    NavbarComponent
  ]
})
export class DashboardModule { }
