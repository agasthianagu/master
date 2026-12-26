import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { categoryLabel, fullName, imageUrl, Product } from '../../data/catalogue';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() comparable = false;
  @Input() compared = false;
  @Input() compareFull = false;
  @Output() compareToggle = new EventEmitter<void>();

  readonly imageUrl = imageUrl;
  readonly categoryLabel = categoryLabel;
  readonly fullName = fullName;
}
