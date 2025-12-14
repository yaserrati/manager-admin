import { Component, OnInit } from '@angular/core';
import { Category } from '../../../shared/models';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CategoryComponent } from "./category/category.component";

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DialogModule, CategoryComponent],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {

  categories : Category[] = [];
  display: boolean = false;
  category : any;

  constructor() { }

  ngOnInit() {
    this.fetch();
  }

  add(){
    this.category = [];
    this.display= true;
  }

  refresh(){
    this.fetch();
  }

  fetch() {
  }

  delete(id: string){
    
  }

  edit(category: Category[]){
    this.category = category;
    this.display = true;
  }

  saver(formData: any){
    if(!formData.isAddForm) {
      this.updateCategory(formData);
    } else {
      this.addCategory(formData);
    }
    this.display = false;
    this.category = [];
  }

  updateCategory(formData: any){
    console.log('update');
    
  }

  addCategory(formData: any){
    console.log('add');
  
  }

}
