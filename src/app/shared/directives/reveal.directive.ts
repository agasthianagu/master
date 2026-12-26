import { AfterViewInit, Directive, ElementRef, OnDestroy } from '@angular/core';

/** Fades content in the first time it scrolls into view. */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = this.host.nativeElement;
    el.classList.add('reveal');
    this.observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.classList.add('is-in');
        this.observer?.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
