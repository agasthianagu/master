import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export type BuyerType = 'Retail' | 'Wholesale' | 'Manufacturing (OEM/bulk)';

export interface QuoteDraft {
  message: string;
  buyer?: BuyerType;
}

/** Carries a quote summary from any product or the finder to the enquiry form on the same page. */
@Injectable({ providedIn: 'root' })
export class QuoteService {
  private readonly drafts = new Subject<QuoteDraft>();
  readonly drafts$ = this.drafts.asObservable();

  start(draft: QuoteDraft): void {
    this.drafts.next(draft);
    document.getElementById('contact')?.scrollIntoView();
  }
}
