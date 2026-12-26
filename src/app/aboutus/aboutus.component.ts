import { Component } from '@angular/core';

@Component({
  selector: 'app-aboutus',
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.scss']
})
export class AboutusComponent {
 scrollTo(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  contactUs() {
    window.open('https://wa.me/919446727864?text=Hi%20GES!%20I’m%20interested%20in%20your%20sustainable%20lighting%20solutions.', '_blank');
  }
}
