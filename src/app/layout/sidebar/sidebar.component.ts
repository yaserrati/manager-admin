import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  constructor(public router : Router) { }

  ngOnInit() {
    console.log('sidebar');
  }

  categories(){
    this.router.navigate(['admin', 'categories']);
  }

  logOut(){
    this.router.navigate(['login']);
  }

}
