import { Component } from '@angular/core';
import { whatsappLink } from '../data/company';

@Component({
  selector: 'app-aboutus',
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.scss'],
})
export class AboutusComponent {
  readonly values = [
    { icon: 'bolt', title: 'Innovation', text: 'We believe creativity drives sustainability — always pushing for smarter, cleaner energy.' },
    { icon: 'shield', title: 'Integrity', text: 'We build trust through transparency, quality, and long-term environmental responsibility.' },
    { icon: 'leaf', title: 'Impact', text: 'Every light we create aims to reduce carbon footprints and illuminate lives sustainably.' },
  ];

  readonly team = [
    { name: 'Manikandan', role: 'Founder & CEO', photo: 'assets/optimised/founder.webp' },
    { name: 'Agasthian.C.M', role: 'Marketing Lead', photo: 'assets/img_avatar.png' },
    { name: 'Anal Raj', role: 'Marketing', photo: 'assets/img_avatar.png' },
  ];

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView();
  }

  contactUs(): void {
    window.open(whatsappLink('Hi GES! I’m interested in your sustainable lighting solutions.'), '_blank', 'noopener');
  }
}
