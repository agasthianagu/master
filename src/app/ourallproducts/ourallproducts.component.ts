import { Component } from '@angular/core';

@Component({
  selector: 'app-ourallproducts',
  templateUrl: './ourallproducts.component.html',
  styleUrls: ['./ourallproducts.component.scss'],
})
export class OurallproductsComponent {
  selectedProduct: any = null;

  products = [
    {
      image: '../../assets/ourSolutions/produt-list-1.jpeg',
      name: 'Solar Semi Integrated Street Light 50W',
      description:
        'High efficiency solar street light suitable for outdoor lighting applications.',
      badge: 'Best Seller',
      details:
        '50W all-in-one solar street light with high lumen output, weather-resistant body and long backup.',
    },
    // {
    //   image: '../../assets/ourSolutions/street-light.jpg',
    //   name: 'Solar Semi Integrated Street Light 50W',
    //   description:
    //     'Durable and energy-efficient solar street light with long backup.',
    //   badge: 'Best Seller',
    //   details:
    //     'Energy efficient solar street light suitable for residential and commercial roads.',
    // },
    // {
    //   name: 'Solar Street Light 50W',
    //   description: 'All-in-one solar street light with easy installation.',
    //   badge: 'Best Seller',
    //   details: 'Integrated battery, panel and controller. Easy pole mounting.',
    // },
    {
      image: '../../assets/ourSolutions/mash-flood-light-60w.jpg',
      name: 'Solar Semi Integrated Street Light 30W',
      description: 'Compact solar street light for small outdoor areas.',
      details: '30W solar street light ideal for pathways and streets.',
    },
    {
      image: '../../assets/ourSolutions/60w-mash.jpg',
      name: 'Solar Semi Integrated High Mast Flood Light 60W',
      description: 'Powerful solar flood light ideal for large open spaces.',
      details:
        'High mast solar flood light for playgrounds, parking areas and yards.',
    },
    {
      image: '../../assets/ourSolutions/bulbs.jpg', // save uploaded image with this name
      name: 'DC LED Bulb',
      description: 'DC LED bulb for solar and battery applications.',
      details: `
• Available Wattages: 3W, 5W, 7W, 9W, 12W, 15W, 18W
• Aluminium body housing
• LED: Edison / Osram or equivalent
• 130 lumens per watt
• CCT: 6500K Cool White
• Aluminium PCB driver
• Input voltages: 12V, 24V, 48V DC
• Warranty: 2 years
`,
    },

    {
      image: '../../assets/tube-light.png',
      name: 'DC 12V Tube Light',
      description: 'Available in 1ft 5W, 2ft 9W, 4ft 18W.',
      details:
        'DC 12V tube lights designed for solar and battery-based lighting systems.',
    },
    {
      image: '../../assets/ourSolutions/flod-light.jpg',
      name: 'DC 12V Flood Light',
      description: '30W, 60W & 90W options available.',
      details:
        'High brightness DC flood lights for outdoor solar applications.',
    },
    {
      image: '../../assets/ourSolutions/tubewithdrive.jpeg',
      name: 'DC 12V & 24V Tube Light',
      description: '9W & 18W variants.',
      details: 'Compatible with both 12V and 24V DC solar systems.',
    },

    /* 🔋 Batteries */
    {
      image: '../../assets/ourSolutions/11.a-lithium-battery.jpg',
      name: 'Rechargeable Lithium Battery',
      description: '11.1V 2600mAh rechargeable lithium battery.',
      details: 'Compact lithium battery for portable solar applications.',
    },
    {
      image: '../../assets/ourSolutions/12Ah-lithium-battery.jpg',
      name: 'Lithium PO4 Battery',
      description: '12.8V 12Ah with one year warranty.',
      details: 'Safe and long-life LiFePO4 battery for solar systems.',
    },
    {
      image: '../../assets/ourSolutions/10AH-lithium-battery.jpg',
      name: 'Lithium Ion Battery',
      description: '11.1V 10Ah & 15Ah, one year warranty.',
      details: 'High performance lithium ion battery for solar lighting.',
    },
    {
      image: '../../assets/ourSolutions/60AH-battery.jpg',
      name: 'Lithium PO4 Battery',
      description: 'Solar lighting application – 12.8V 60Ah.',
      details: 'High capacity battery for large solar installations.',
    },
    {
      image: '../../assets/ourSolutions/45AH-battery.jpg',
      name: 'Lithium PO4 Battery',
      description: '12.8V 45Ah, 2000 cycles, 3 years warranty.',
      details: 'Long cycle life battery for solar street lights.',
    },
    {
      image: '../../assets/ourSolutions/6AH-battery.jpg',
      name: 'Lithium PO4 Battery',
      description: '12.8V 6Ah & 12Ah options.',
      details: 'Compact battery suitable for small solar lights.',
    },
    {
      image: '../../assets/ourSolutions/15AH-battery.jpg',
      name: 'Lithium PO4 Battery',
      description: '12.8V 15Ah & 30Ah, 2000 cycles, 3 years warranty.',
      details: 'Reliable LiFePO4 battery for solar power storage.',
    },
    {
      image: '../../assets/ourSolutions/30AH-12.8-battery.jpg',
      name: 'Lithium LiFePO4 Battery',
      description: '12.8V 30Ah, 2000 cycles, 3 years warranty.',
      details: 'High efficiency LiFePO4 battery for solar lighting.',
    },
  ];

  openProduct(product: any) {
    this.selectedProduct = product;
  }

  closeProduct() {
    this.selectedProduct = null;
  }
}
