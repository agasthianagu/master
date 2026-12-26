import { Component } from '@angular/core';
import { whatsappLink } from '../../data/company';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  getInTouch(): void {
    window.open(whatsappLink(), '_blank', 'noopener');
  }
}
