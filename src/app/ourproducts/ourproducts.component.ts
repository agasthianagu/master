import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-ourproducts',
  templateUrl: './ourproducts.component.html',
  styleUrls: ['./ourproducts.component.scss']
})
export class OurproductsComponent implements OnInit, OnDestroy {
  products = [
    {
      name: 'LED Bulbs',
      desc: 'Energy-efficient and long-lasting LED bulbs for every space.',
      image: '../../assets/led-bulb.png'
    },
    {
      name: 'Solar Street Lights',
      desc: 'Smart solar-powered lighting for streets and communities.',
      image: '../../assets/street-ligt.png'
    },
    {
      name: 'LED Tube Lights',
      desc: 'Bright, durable, and eco-friendly tube lighting solutions.',
      image: '../../assets/tube-light.png'
    },
    {
      name: 'Lithium Batteries',
      desc: 'Reliable and efficient lithium batteries for modern energy needs.',
      image: '../../assets/ourSolutions/10AH-lithium-battery.jpg'
    },
        {
      name: 'Solar Lights',
      desc: 'High-efficiency, durable, and weather-resistant LED lights for modern energy needs.',
      image: '../../assets/solar-led-focus-light.png'
    }
  ];

  features = [
    { icon: 'fas fa-lightbulb', title: 'Energy Efficient', desc: 'Save more energy with eco-smart lighting solutions.' },
    { icon: 'fas fa-battery-full', title: 'Long Life', desc: 'Designed for durability and consistent performance.' },
    { icon: 'fas fa-sun', title: 'Sustainable', desc: 'Empowering a cleaner, greener future.' },

  ];

  testimonials = [
    { quote: 'Their LED bulbs transformed our office lighting experience!', author: 'Selvam P.' },
    { quote: 'Great quality and amazing service. Highly recommend!', author: 'Meera S.' },
    { quote: 'Their solar solutions helped us save big on electricity bills.', author: 'Rahul K.' },
  ];

  currentIndex = 0;
  intervalId: any;

  ngOnInit() {
    this.startCarousel();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  getTransform() {
    return `translateX(-${this.currentIndex * 100}%)`;
  }

  startCarousel() {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.products.length;
    }, 4000);
  }

  pauseCarousel() {
    clearInterval(this.intervalId);
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }
}
