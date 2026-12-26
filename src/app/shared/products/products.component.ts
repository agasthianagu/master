import { Component } from '@angular/core';
import { CATEGORIES, CategoryId, HERO_SLIDES, Product, PRODUCTS } from '../../data/catalogue';

const MAX_SHOWN = 4;

interface Filter {
  id: CategoryId | null;
  label: string;
  blurb: string;
}

const FLAGSHIP: Filter = {
  id: null,
  label: 'Flagship',
  blurb: 'Our flagship lights and batteries, for homes, streets, farms and open grounds.',
};

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent {
  readonly filters: Filter[] = [FLAGSHIP, ...CATEGORIES];
  active = FLAGSHIP;

  get visible(): Product[] {
    const products = this.active.id
      ? PRODUCTS.filter((p) => p.category === this.active.id)
      : HERO_SLIDES.map((s) => s.product);
    return products.slice(0, MAX_SHOWN);
  }

  trackSlug(_: number, p: Product): string {
    return p.slug;
  }
}
