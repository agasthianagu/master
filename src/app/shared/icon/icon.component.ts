import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

const ICONS = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  battery: 'M3 8h15v8H3zM21 11v2M7 11v2M11 11v2',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  check: 'M4 12.5 9.5 18 20 6.5',
  chat: 'M4 20l1.4-4A8 8 0 1 1 8.6 19zM9 11h6M9 14h4',
  close: 'M6 6l12 12M18 6 6 18',
  compare: 'M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4',
  factory: 'M3 21V10l6 4v-4l6 4V4h5v17zM8 17h1M12 17h1M16 17h1',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z',
  home: 'M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6',
  leaf: 'M5 19c0-9 5-14 15-14 0 10-5 15-13 14M5 21c1-5 4-8 8-10',
  left: 'M15 5l-7 7 7 7',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  mast: 'M12 8v13M8 21h8M5 4h14v4H5zM9 4v4M15 4v4',
  menu: 'M4 7h16M4 12h16M4 17h16',
  pause: 'M9 5v14M15 5v14',
  phone: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
  pin: 'M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',
  play: 'M7 4l13 8-13 8z',
  right: 'M9 5l7 7-7 7',
  road: 'M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v3',
  shield: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
  tag: 'M3 12V3h9l9 9-9 9zM7.500 7.500h.01',
  wrench: 'M14 7a4 4 0 0 1 5-4l-2.500 2.500 2 2L21 5a4 4 0 0 1-5.500 5L7 18.500a2 2 0 0 1-3-3L12.500 8',
} as const;

@Component({
  selector: 'app-icon',
  template: `<svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="path" /></svg>`,
  styles: [
    `
      :host { display: inline-flex; flex: none; width: 1.25em; height: 1.25em; }
      svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  @Input() name = '';

  get path(): string {
    return (ICONS as Record<string, string>)[this.name] ?? '';
  }
}
