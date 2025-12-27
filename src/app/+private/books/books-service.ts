import { Injectable,OnInit } from '@angular/core';
import { bookItem } from './books';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
   private data:bookItem[]=[
  {id:1,title:'c++',writer:'اون',publisher:'اونا'},
  {id:2,title:'پایگاه داده',writer:'اون',publisher:'اونا'},
  {id:3,title:'مبتنی بر وب',writer:'اون',publisher:'اونا',price:900000},
  {id:4,title:'برنامه نویسی',writer:'اون',publisher:'اونا',price: 2340000 },
  ];
  // تابعی که لیست کتاب هارا تحویل می دهد
  // فعلا با داده ماک کار می کند در آینده باید از بک اند داده دریافت کند
  list(){
    return [...this.data];
  }
  // یه تابع که کتاب به عنوان پارامتر دریافت و به لیست کتاب ها اضافه می کند
  add(item:bookItem){
    this.data.push(item);
  }
  
  edit(item:bookItem) {
    const index=this.data.findIndex(b=>b.id==item.id);
    if(index!=-1) {
      this.data[index].title=item.title;
      this.data[index].writer=item.writer;
      this.data[index].publisher=item.publisher;
      this.data[index].price=item.price;
    }
  }
   remove(item:bookItem) {
      this.data=this.data.filter(b=>b.id!=item.id);
    }
  }

