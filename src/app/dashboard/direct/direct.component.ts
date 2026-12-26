import { Component } from '@angular/core';
import { COMPANY } from '../../data/company';
import { BuyerType, QuoteService } from '../../shared/quote.service';

@Component({
  selector: 'app-direct',
  templateUrl: './direct.component.html',
  styleUrls: ['./direct.component.scss'],
})
export class DirectComponent {
  readonly company = COMPANY;
  readonly ways: { title: string; text: string; icon: string; action: string; buyer: BuyerType; message: string }[] = [
    {
      title: 'Manufacturing',
      text: 'Custom bulk orders for contractors, municipalities and brands. Tell us the wattage, battery and quantity.',
      icon: 'factory',
      action: 'Discuss a custom order',
      buyer: 'Manufacturing (OEM/bulk)',
      message: 'I would like to discuss a custom bulk order. Product and quantity: ',
    },
    {
      title: 'Wholesale',
      text: 'Factory pricing for electrical shops, installers and resellers who buy in quantity.',
      icon: 'tag',
      action: 'Ask for wholesale prices',
      buyer: 'Wholesale',
      message: 'Please send me wholesale prices for: ',
    },
    {
      title: 'Retail',
      text: 'Buy a single light, battery or kit for your home, shop or farm, with advice on what fits.',
      icon: 'home',
      action: 'Buy for my home or shop',
      buyer: 'Retail',
      message: 'I would like to buy: ',
    },
  ];

  constructor(private readonly quotes: QuoteService) {}

  enquire(way: { buyer: BuyerType; message: string }): void {
    this.quotes.start({ buyer: way.buyer, message: way.message });
  }
}
