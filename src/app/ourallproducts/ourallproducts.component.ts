import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import {
  CATEGORIES,
  CategoryId,
  fullName,
  imageUrl,
  isCategory,
  Product,
  PRODUCTS,
  SPEC_FIELDS,
} from '../data/catalogue';
import { QuoteService } from '../shared/quote.service';

const MAX_COMPARE = 3;

interface ComparisonRow {
  label: string;
  /** One per product. Empty when the spec has not been published. */
  values: string[];
  differs: boolean;
}

@Component({
  selector: 'app-ourallproducts',
  templateUrl: './ourallproducts.component.html',
  styleUrls: ['./ourallproducts.component.scss'],
})
export class OurallproductsComponent {
  readonly categories = CATEGORIES;
  readonly maxCompare = MAX_COMPARE;
  readonly fullName = fullName;
  readonly imageUrl = imageUrl;

  /** The filter lives in the URL so it can be shared and survives the back button. */
  readonly view$ = this.route.queryParamMap.pipe(
    map((params) => {
      const requested = params.get('category');
      const category: CategoryId | null = isCategory(requested) ? requested : null;
      return { category, products: PRODUCTS.filter((p) => !category || p.category === category) };
    })
  );

  compared: Product[] = [];
  comparison: ComparisonRow[] = [];

  constructor(private readonly route: ActivatedRoute, private readonly quotes: QuoteService) {}

  toggleCompare(product: Product): void {
    if (this.compared.includes(product)) {
      this.setCompared(this.compared.filter((p) => p !== product));
    } else if (this.compared.length < MAX_COMPARE) {
      this.setCompared([...this.compared, product]);
    }
  }

  setCompared(products: Product[]): void {
    this.compared = products;
    this.comparison = SPEC_FIELDS.map(({ key, label }) => {
      const values = products.map((p) => p.specs[key] ?? '');
      return { label, values, differs: new Set(values).size > 1 };
    }).filter((row) => row.values.some(Boolean));
  }

  showComparison(): void {
    document.getElementById('compare')?.scrollIntoView();
  }

  quoteCompared(): void {
    this.quotes.start({
      message: `Please quote for:\n${this.compared.map((p) => `- ${fullName(p)}`).join('\n')}`,
    });
  }

  trackSlug(_: number, p: Product): string {
    return p.slug;
  }
}
