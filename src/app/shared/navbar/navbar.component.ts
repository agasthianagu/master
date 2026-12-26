import { Component, HostListener } from '@angular/core';
import { COMPANY } from '../../data/company';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {
  readonly company = COMPANY;
  menuOpen = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen = false;
  }

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView();
    this.closeMenu();
  }
}
