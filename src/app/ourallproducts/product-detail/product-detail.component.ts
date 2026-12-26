import { Component, OnDestroy } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { categoryLabel, fullName, getProduct, imageUrl, Product, PRODUCTS, SPEC_FIELDS, SpecKey } from '../../data/catalogue';
import { whatsappLink } from '../../data/company';
import { QuoteService } from '../../shared/quote.service';

type TabId = 'specs' | 'applications' | 'installation';

const PILLS: { key: SpecKey; icon: string; label: string }[] = [
  { key: 'power', icon: 'bolt', label: 'Wattage' },
  { key: 'battery', icon: 'battery', label: 'Battery' },
  { key: 'panel', icon: 'sun', label: 'Solar panel' },
  { key: 'rating', icon: 'shield', label: 'Weather rating' },
  { key: 'warranty', icon: 'check', label: 'Warranty' },
];

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
})
export class ProductDetailComponent implements OnDestroy {
  readonly tabs: { id: TabId; label: string }[] = [
    { id: 'specs', label: 'Technical Specs' },
    { id: 'applications', label: 'Applications' },
    { id: 'installation', label: 'Installation & Wiring' },
  ];
  readonly imageUrl = imageUrl;
  readonly fullName = fullName;
  readonly categoryLabel = categoryLabel;

  product!: Product;
  image = '';
  tab: TabId = 'specs';
  pills: { icon: string; label: string; value: string }[] = [];
  specs: { label: string; value: string }[] = [];
  related: Product[] = [];
  whatsapp = '';

  private readonly subscription: Subscription;

  constructor(route: ActivatedRoute, router: Router, private readonly title: Title, private readonly quotes: QuoteService) {
    this.subscription = route.paramMap.subscribe((params) => {
      const product = getProduct(params.get('slug'));
      if (product) this.show(product);
      else router.navigate(['/ourallproducts'], { replaceUrl: true });
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  /** Arrow keys move between tabs, as screen reader users expect. */
  onTabKey(event: KeyboardEvent): void {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    const index = this.tabs.findIndex((t) => t.id === this.tab);
    this.tab = this.tabs[(index + by + this.tabs.length) % this.tabs.length].id;
    document.getElementById(`tab-${this.tab}`)?.focus();
  }

  getQuote(): void {
    this.quotes.start({ message: this.enquiry() });
  }

  private show(product: Product): void {
    this.product = product;
    this.image = product.images[0];
    this.tab = 'specs';
    this.pills = PILLS.flatMap(({ key, icon, label }) => {
      const value = product.specs[key];
      return value ? [{ icon, label, value }] : [];
    });
    this.specs = SPEC_FIELDS.flatMap(({ key, label }) => {
      const value = product.specs[key];
      return value ? [{ label, value }] : [];
    });
    this.related = PRODUCTS.filter((p) => p !== product)
      .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
      .slice(0, 4);
    this.whatsapp = whatsappLink(`Hi GES! ${this.enquiry()}`);
    this.title.setTitle(`${fullName(product)} | Green Energy Solutions, Palakkad`);
  }

  private enquiry(): string {
    return `I would like a quote for: ${fullName(this.product)}.`;
  }
}
