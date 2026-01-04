import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BooksService } from './books-service';
import { inject } from '@angular/core';
import { Thing } from '../../+public/+shared/+base/base-thing';
import { BaseCrudPage } from '../../+public/+shared/+base/base-crud-pages';
import { BaseCrudComponent, column } from "../../+public/+shared/+base/base-crud-component/base-crud-component";

@Component({
  selector: 'app-books',
  imports: [FormsModule, BaseCrudComponent],
  templateUrl: './books.html',
  styleUrl: './books.scss',
})
export class Books extends BaseCrudPage<bookItem> implements OnInit {

ngOnInit(): void {
   this.item={
    title:'',
    publisher:'',
    writer:'',
    price:0
     }
this.dataRefresh();
}
override setService = inject(BooksService);
override addprepair(): void {
  this.item={
    title:'',
    publisher:'',
    writer:'',
    price:0
  }
}
bookscolumns:column[]=[
  {field:'id',title:'شناسه'},
  {field:'title',title:'عنوان'},
  {field:'publisher',title:'ناشر'},
  {field:'price',title:'قیمت'},
]
}

export interface bookItem extends Thing{
  title:string;
  writer:string;
  publisher:string;
  price?:number;
}


