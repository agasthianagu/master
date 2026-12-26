import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { fullName, HERO_SLIDES, imageUrl, Tone } from '../../data/catalogue';
import { QuoteService } from '../../shared/quote.service';

const STEP_ANGLE = (20 * Math.PI) / 180;
const PANEL_GAP = 1.15;
const VISIBLE_SIDE = 3.4;
const DRAG_THRESHOLD = 6;

const mod = (n: number, m: number): number => ((n % m) + m) % m;
const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n));

/**
 * Panels sit on the inside of a cylinder around the viewer. `position` is the
 * slide index at the front, unbounded and fractional while moving. Frames only
 * run while something moves, and write to the DOM outside Angular's zone.
 */
@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  @ViewChild('stage') private stage!: ElementRef<HTMLElement>;
  @ViewChildren('panel') private panels!: QueryList<ElementRef<HTMLElement>>;

  readonly slides = HERO_SLIDES;
  readonly tones: Tone[] = ['solar', 'emerald', 'daylight'];
  readonly imageUrl = imageUrl;

  active = 0;
  paused = false;
  dragging = false;
  offscreen = false;

  private readonly reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private position = 0;
  private target = 0;
  private panelWidth = 220;
  private frame = 0;
  private lastFrame = 0;
  private pointer: { id: number; startX: number; startPosition: number; lastX: number; lastTime: number; velocity: number } | null = null;
  private swallowClick = false;
  private observer?: IntersectionObserver;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly zone: NgZone,
    private readonly router: Router,
    private readonly quotes: QuoteService
  ) {}

  get current() {
    return this.slides[this.active];
  }

  ngAfterViewInit(): void {
    this.measure();
    this.observer = new IntersectionObserver(([entry]) => {
      this.zone.run(() => (this.offscreen = !entry.isIntersecting));
    });
    this.observer.observe(this.host.nativeElement.firstElementChild!);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    this.observer?.disconnect();
  }

  @HostListener('window:resize')
  measure(): void {
    this.panelWidth = this.panels.first.nativeElement.offsetWidth;
    this.render();
  }

  step(by: number): void {
    this.moveTo(this.target + by);
  }

  getQuote(): void {
    this.quotes.start({ message: `I would like a quote for: ${fullName(this.current.product)}.` });
  }

  onPanel(index: number): void {
    if (this.swallowClick) return;
    const offset = this.offsetOf(index);
    if (Math.abs(offset) < 0.5) {
      this.router.navigate(['/ourallproducts', this.slides[index].product.slug]);
    } else {
      this.moveTo(this.target + Math.round(offset));
    }
  }

  onDown(e: PointerEvent): void {
    this.swallowClick = false;
    if (e.button !== 0) return;
    this.pointer = {
      id: e.pointerId,
      startX: e.clientX,
      startPosition: this.position,
      lastX: e.clientX,
      lastTime: e.timeStamp,
      velocity: 0,
    };
  }

  onMove(e: PointerEvent): void {
    const p = this.pointer;
    if (!p || p.id !== e.pointerId) return;
    const travelled = e.clientX - p.startX;
    if (!this.dragging) {
      if (Math.abs(travelled) < DRAG_THRESHOLD) return;
      this.dragging = true;
      this.swallowClick = true;
      this.stage.nativeElement.setPointerCapture(e.pointerId);
    }
    const elapsed = Math.max(1, e.timeStamp - p.lastTime);
    p.velocity = 0.7 * ((e.clientX - p.lastX) / elapsed) + 0.3 * p.velocity;
    p.lastX = e.clientX;
    p.lastTime = e.timeStamp;
    this.target = p.startPosition - travelled / (this.panelWidth * PANEL_GAP);
    this.animate();
  }

  onUp(): void {
    const p = this.pointer;
    this.pointer = null;
    if (!p || !this.dragging) return;
    this.dragging = false;
    const flick = (p.velocity * 160) / (this.panelWidth * PANEL_GAP);
    this.moveTo(Math.round(this.target - clamp(flick, -2, 2)));
  }

  private moveTo(target: number): void {
    this.target = Math.round(target);
    this.active = mod(this.target, this.slides.length);
    if (this.reducedMotion) this.position = this.target;
    this.animate();
  }

  private animate(): void {
    if (this.frame) return;
    this.lastFrame = performance.now();
    this.zone.runOutsideAngular(() => (this.frame = requestAnimationFrame(this.tick)));
  }

  private readonly tick = (now: number): void => {
    const seconds = Math.min(0.05, Math.max(0, now - this.lastFrame) / 1000);
    this.lastFrame = now;
    const stiffness = this.dragging ? 28 : 7;
    this.position += (this.target - this.position) * (1 - Math.exp(-seconds * stiffness));
    const settled = !this.dragging && Math.abs(this.target - this.position) < 0.001;
    if (settled) this.position = this.target;
    this.render();
    this.frame = settled ? 0 : requestAnimationFrame(this.tick);
  };

  /** Signed distance from the front, going the short way round the ring. */
  private offsetOf(index: number): number {
    const n = this.slides.length;
    return mod(index - this.position + n / 2, n) - n / 2;
  }

  private render(): void {
    const radius = (this.panelWidth * PANEL_GAP) / Math.sin(STEP_ANGLE);
    this.panels.forEach(({ nativeElement: el }, i) => {
      const offset = this.offsetOf(i);
      const distance = Math.abs(offset);
      const angle = offset * STEP_ANGLE;
      const x = radius * Math.sin(angle);
      const z = radius * (1 - Math.cos(angle));
      const scale = 1 + 0.14 * Math.max(0, 1 - distance);
      const opacity = clamp((VISIBLE_SIDE - distance) * 2, 0, 1);
      el.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${-angle}rad) scale(${scale})`;
      el.style.opacity = `${opacity}`;
      el.style.visibility = opacity ? 'visible' : 'hidden';
      (el.querySelector('.shade') as HTMLElement).style.opacity = `${clamp(distance * 0.3, 0, 0.62)}`;
    });
  }
}
