import { Component, ElementRef, NgZone, OnDestroy, OnInit } from '@angular/core';
import { whatsappLink } from '../../data/company';

@Component({
  selector: 'app-whatsapp-float',
  templateUrl: './whatsapp-float.component.html',
  styleUrls: ['./whatsapp-float.component.scss'],
})
export class WhatsappFloatComponent implements OnInit, OnDestroy {
  readonly link = whatsappLink();

  constructor(private readonly host: ElementRef<HTMLElement>, private readonly zone: NgZone) {}

  ngOnInit(): void {
    this.update();
    this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.update, { passive: true }));
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.update);
  }

  private readonly update = (): void => {
    this.host.nativeElement.classList.toggle('at-top', window.scrollY < 300);
  };
}
