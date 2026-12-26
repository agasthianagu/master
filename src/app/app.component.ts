import { ViewportScroller } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationStart, Router, Scroll } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'GES';

  constructor(router: Router, scroller: ViewportScroller) {
    scroller.setOffset([0, 88]);

    // Smooth scrolling suits links within a page. A new page should open at the top at once.
    const root = document.documentElement;
    const pathOf = (url: string) => url.split(/[?#]/)[0];
    router.events.subscribe((event) => {
      if (event instanceof NavigationStart && pathOf(event.url) !== pathOf(router.url)) {
        root.style.scrollBehavior = 'auto';
      } else if (event instanceof Scroll) {
        setTimeout(() => (root.style.scrollBehavior = ''), 100);
      }
    });
  }
}
