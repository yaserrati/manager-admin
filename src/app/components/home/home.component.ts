import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  isAuth: boolean = false;

  constructor(public router : Router) {
  }

  ngOnInit() {
    this.checkAuth();
  }

  dashboard(){
    this.router.navigate(['admin', 'dashboard']);
  }

  async checkAuth(){
    console.log('check auth');
    this.isAuth = true;
  }

}
