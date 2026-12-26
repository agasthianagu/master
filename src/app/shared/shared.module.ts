import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ContactComponent } from './contact/contact.component';
import { ImageFallbackDirective } from './directives/image-fallback.directive';
import { MagneticDirective } from './directives/magnetic.directive';
import { RevealDirective } from './directives/reveal.directive';
import { FooterComponent } from './footer/footer.component';
import { IconComponent } from './icon/icon.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { ProductsComponent } from './products/products.component';
import { WhatsappFloatComponent } from './whatsapp-float/whatsapp-float.component';

const SHARED = [
  ContactComponent,
  FooterComponent,
  IconComponent,
  ImageFallbackDirective,
  MagneticDirective,
  NavbarComponent,
  ProductCardComponent,
  ProductsComponent,
  RevealDirective,
  WhatsappFloatComponent,
];

@NgModule({
  declarations: SHARED,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  exports: [...SHARED, CommonModule, RouterModule],
})
export class SharedModule {}
