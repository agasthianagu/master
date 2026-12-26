import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

public getInTouch() {
  const url = "https://wa.me/919446727864?text=Hi%20GES!%20I'm%20interested%20in%20your%20LED%20lighting%20solutions.";
  window.open(url, "_blank");
}
}
