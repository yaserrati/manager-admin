import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  state: any;
  
  categories : number =0;
  products : number =0;
  sales: number =0;

  constructor() {

    
  }

  ngOnInit() {
    
  }

}
