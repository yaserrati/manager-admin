import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  @Input() product: any;
  @Input() display: boolean = false;
  @Output() call = new EventEmitter<any>();

  categories: any[] = [];


  isAddForm: boolean = false;

  //My fields
  fields: any[] = [];

  formConfig: any = {
    name: 'productForm',
    enctype: 'text/plain',
  };

  constructor() {}

  ngOnInit(){

  }

  callBack(formData: any){
    console.log(formData);
    
  }

}
