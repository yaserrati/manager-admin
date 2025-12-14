import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit {

  @Input() category: any;
  @Input() display: boolean = false;

  isAddForm: boolean = false;


  constructor() { }

  ngOnInit(){
    this.isAddForm = this.category?.name ? false : true;

  }

  callBack(formData: any){
    console.log(formData);
  }

}
