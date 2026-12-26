import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { COMPANY, emailLink, whatsappLink } from '../../data/company';
import { BuyerType, QuoteDraft, QuoteService } from '../quote.service';

const hasText = Validators.pattern(/\S/);

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent implements OnInit, OnDestroy {
  readonly company = COMPANY;
  readonly whatsapp = whatsappLink();
  readonly buyers: BuyerType[] = ['Retail', 'Wholesale', 'Manufacturing (OEM/bulk)'];

  readonly form = new FormGroup({
    buyer: new FormControl<BuyerType>('Retail', { nonNullable: true }),
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, hasText] }),
    phone: new FormControl('', { nonNullable: true }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required, hasText] }),
  });

  private subscription?: Subscription;

  constructor(private readonly quotes: QuoteService) {}

  ngOnInit(): void {
    this.subscription = this.quotes.drafts$.subscribe((draft) => this.applyDraft(draft));
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  invalid(field: 'name' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  sendWhatsapp(): void {
    if (this.validate()) window.open(whatsappLink(this.compose()), '_blank', 'noopener');
  }

  sendEmail(): void {
    if (this.validate()) window.location.href = emailLink('Quote request from the GES website', this.compose());
  }

  /** Keeps anything the customer has already typed. */
  private applyDraft({ message, buyer }: QuoteDraft): void {
    const control = this.form.controls.message;
    const typed = control.dirty ? control.value.trim() : '';
    control.setValue(typed && !typed.includes(message) ? `${typed}\n\n${message}` : typed || message);
    if (buyer) this.form.controls.buyer.setValue(buyer);
  }

  private validate(): boolean {
    this.form.markAllAsTouched();
    return this.form.valid;
  }

  private compose(): string {
    const { buyer, name, phone, message } = this.form.getRawValue();
    return [
      'Hi GES!',
      message.trim(),
      '',
      `Name: ${name.trim()}`,
      ...(phone.trim() ? [`Phone: ${phone.trim()}`] : []),
      `Buying as: ${buyer}`,
    ].join('\n');
  }
}
