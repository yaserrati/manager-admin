import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  user: any;

  constructor() {
    //this.user = JSON.parse(localStorage.getItem('user') || '{}');
    //console.log(this.user);
  }

}
