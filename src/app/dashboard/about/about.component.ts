import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent {
  readonly highlights = [
    { icon: 'leaf', title: 'Eco-Friendly Technology', text: 'All our products are designed for energy efficiency and environmental sustainability.' },
    { icon: 'shield', title: 'Quality & Durability', text: 'We use the best materials and advanced engineering to ensure long-lasting performance.' },
    { icon: 'headset', title: 'Reliable Support', text: 'Our dedicated support team ensures quick assistance and after-sales service.' },
    { icon: 'bolt', title: 'Innovation Driven', text: 'We continuously improve our products to stay ahead with cutting-edge energy solutions.' },
  ];

  readonly steps = [
    { icon: 'chat', title: 'Consultation', text: 'We assess your energy needs and recommend the best sustainable solution for your environment.' },
    { icon: 'wrench', title: 'Installation', text: 'Our certified experts handle the installation quickly and efficiently.' },
    { icon: 'headset', title: 'Support', text: 'Enjoy lifetime support and maintenance for a worry-free experience.' },
  ];

  readonly impact = [
    { figure: '500+', text: 'Homes powered by solar energy' },
    { figure: '1200 tons', text: 'CO₂ emissions reduced annually' },
    { figure: '98%', text: 'Customer satisfaction rate' },
  ];

  readonly testimonials = [
    { quote: 'Switching to Green Energy Solutions cut our electricity bill by 40%!', author: 'Ramesh, Customer' },
    { quote: 'Reliable service and great support team — highly recommended!', author: 'Raja, Bright Industries' },
    { quote: 'Sustainable products that truly make a difference.', author: 'Santhosh, Green Furniture' },
  ];
}
