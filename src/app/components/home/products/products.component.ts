
import { Category, Product } from '../../../shared/models';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ProductComponent } from "./product/product.component";

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DialogModule, ProductComponent],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {

  products : Product[] = [];
  categories : Category[] = [];
  display: boolean = false;
  product : any;

  constructor() { }

  ngOnInit() {
    this.fetch();
  }

  add(){
    this.product = [];
    this.display= true;
  }

  refresh(){
    this.fetch();
  }

  async fetch() {
    
  }

  delete(id: string){
    
  }

  edit(product: Product[]){
    this.product = product;
    this.display = true;
  }

  saver(formData: any){
    this.display = false;
    this.product = [];
  }

  async findCategory(category_id: string){
    
  }

  updateProduct(formData: any){
    
  }

  addProduct(formData: any){
    
  }
}
