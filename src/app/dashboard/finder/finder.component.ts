import { Component } from '@angular/core';
import { whatsappLink } from '../../data/company';
import {
  BACKUP_HOURS,
  describePack,
  FINDER_ASSUMPTIONS,
  quoteMessage,
  Recommendation,
  recommend,
  Space,
  SPACES,
} from '../../data/lighting-finder';
import { imageUrl } from '../../data/catalogue';
import { QuoteService } from '../../shared/quote.service';

const MAX_LAMPS = 40;

@Component({
  selector: 'app-finder',
  templateUrl: './finder.component.html',
  styleUrls: ['./finder.component.scss'],
})
export class FinderComponent {
  readonly spaces = SPACES;
  readonly backupHours = BACKUP_HOURS;
  readonly assumptions = FINDER_ASSUMPTIONS;
  readonly describePack = describePack;
  readonly imageUrl = imageUrl;

  space!: Space;
  amount = 0;
  option = '';
  hours = 10;

  result!: Recommendation;
  message = '';
  whatsapp = '';
  lamps: number[] = [];

  constructor(private readonly quotes: QuoteService) {
    this.pickSpace(SPACES[1]);
  }

  get fill(): string {
    const { min, max } = this.space.measure;
    return `${((this.amount - min) / (max - min)) * 100}%`;
  }

  pickSpace(space: Space): void {
    this.space = space;
    this.amount = space.measure.initial;
    this.option = space.option.choices[0].id;
    this.update();
  }

  setAmount(value: string): void {
    this.amount = Number(value);
    this.update();
  }

  nudge(direction: 1 | -1): void {
    const { min, max, step } = this.space.measure;
    this.amount = Math.min(max, Math.max(min, this.amount + direction * step));
    this.update();
  }

  setOption(id: string): void {
    this.option = id;
    this.update();
  }

  setHours(hours: number): void {
    this.hours = hours;
    this.update();
  }

  requestQuote(): void {
    this.quotes.start({ message: this.message, buyer: this.result.bulk ? 'Wholesale' : 'Retail' });
  }

  private update(): void {
    const input = { space: this.space.id, amount: this.amount, option: this.option, hours: this.hours };
    this.result = recommend(input);
    this.message = quoteMessage(input, this.result);
    this.whatsapp = whatsappLink(`Hi GES!\n${this.message}`);
    this.lamps = Array.from({ length: Math.min(this.result.quantity, MAX_LAMPS) }, (_, i) => i);
  }
}
