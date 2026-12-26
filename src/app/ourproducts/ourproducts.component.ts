import { Component } from '@angular/core';
import { CategoryId, imageUrl, Tone } from '../data/catalogue';

interface FocusArea {
  name: string;
  desc: string;
  image: string;
  tone: Tone;
  /** Opens one product, or a filtered list when there are several. */
  slug?: string;
  category?: CategoryId;
}

@Component({
  selector: 'app-ourproducts',
  templateUrl: './ourproducts.component.html',
  styleUrls: ['./ourproducts.component.scss'],
})
export class OurproductsComponent {
  readonly imageUrl = imageUrl;

  readonly products: FocusArea[] = [
    { name: 'Solar Street Lights', desc: 'Smart solar-powered lighting for streets and communities.', image: 'street-pole', tone: 'solar', category: 'street' },
    { name: 'Lithium Batteries', desc: 'Reliable and efficient lithium batteries for modern energy needs.', image: 'battery-10ah', tone: 'emerald', category: 'dc-battery' },
    { name: 'LED Bulbs', desc: 'Energy-efficient and long-lasting LED bulbs for every space.', image: 'led-bulbs', tone: 'daylight', slug: 'dc-led-bulb' },
    { name: 'LED Tube Lights', desc: 'Bright, durable, and eco-friendly tube lighting solutions.', image: 'tube-light', tone: 'daylight', slug: 'dc-tube-light-12v' },
    { name: 'Solar Lights', desc: 'High-efficiency, durable, and weather-resistant LED lights for modern energy needs.', image: 'focus-light', tone: 'solar', category: 'focus' },
  ];

  readonly features = [
    { icon: 'bolt', title: 'Energy Efficient', desc: 'Save more energy with eco-smart lighting solutions.' },
    { icon: 'battery', title: 'Long Life', desc: 'Designed for durability and consistent performance.' },
    { icon: 'sun', title: 'Sustainable', desc: 'Empowering a cleaner, greener future.' },
  ];

  readonly impact = [
    { figure: '10K+', text: 'Happy Customers' },
    { figure: '250+', text: 'Projects Completed' },
    { figure: '500M+', text: 'Energy Units Saved' },
  ];

  readonly testimonials = [
    { quote: 'Their LED bulbs transformed our office lighting experience!', author: 'Selvam P.' },
    { quote: 'Great quality and amazing service. Highly recommend!', author: 'Meera S.' },
    { quote: 'Their solar solutions helped us save big on electricity bills.', author: 'Rahul K.' },
  ];

  linkFor(p: FocusArea): string[] {
    return p.slug ? ['/ourallproducts', p.slug] : ['/ourallproducts'];
  }
}
