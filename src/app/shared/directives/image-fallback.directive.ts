import { Directive, ElementRef, HostListener } from '@angular/core';

const FALLBACK = 'assets/optimised/fallback.svg';

/** Applies to every image in modules that import SharedModule. */
@Directive({ selector: 'img' })
export class ImageFallbackDirective {
  constructor(private readonly host: ElementRef<HTMLImageElement>) {}

  @HostListener('error')
  onError(): void {
    const img = this.host.nativeElement;
    if (img.src.endsWith(FALLBACK)) return;
    img.removeAttribute('srcset');
    img.src = FALLBACK;
  }
}
