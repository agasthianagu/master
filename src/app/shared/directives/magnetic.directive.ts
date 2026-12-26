import { Directive, ElementRef, NgZone, OnDestroy, OnInit } from '@angular/core';

const PULL = 0.22;

/** Buttons lean slightly towards the mouse. Does nothing on touch or with reduced motion. */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective implements OnInit, OnDestroy {
  private readonly el: HTMLElement;

  constructor(host: ElementRef<HTMLElement>, private readonly zone: NgZone) {
    this.el = host.nativeElement;
  }

  ngOnInit(): void {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    this.zone.runOutsideAngular(() => {
      this.el.addEventListener('pointermove', this.move);
      this.el.addEventListener('pointerleave', this.reset);
    });
  }

  ngOnDestroy(): void {
    this.el.removeEventListener('pointermove', this.move);
    this.el.removeEventListener('pointerleave', this.reset);
  }

  private readonly move = (e: PointerEvent): void => {
    const box = this.el.getBoundingClientRect();
    const x = (e.clientX - box.left - box.width / 2) * PULL;
    const y = (e.clientY - box.top - box.height / 2) * PULL;
    this.el.style.transform = `translate(${x}px, ${y}px)`;
  };

  private readonly reset = (): void => {
    this.el.style.transform = '';
  };
}
