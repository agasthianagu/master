import { Component } from '@angular/core';
import { CATEGORIES } from '../../data/catalogue';
import { COMPANY, whatsappLink } from '../../data/company';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  readonly company = COMPANY;
  readonly categories = CATEGORIES;
  readonly whatsapp = whatsappLink();
  readonly year = new Date().getFullYear();
}
