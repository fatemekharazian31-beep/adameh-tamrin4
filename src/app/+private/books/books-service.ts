import { Injectable,OnInit } from '@angular/core';
import { bookItem } from './books';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
   private data:bookItem[]=[
  {id:1,title:'هنر حرفه ای غر زدن',writer:'اعتراض الدوله',publisher:'همینی که هست',price:678900000},
  {id:2,title:'شاخ بازی های روزمره',writer:'دکتر جدی نگیر',publisher:'چاپخانه لبخند اجباری',price:890000000},
  {id:3,title:'بقا در جمع فامیل فضول',writer:'نجات یافته باشی',publisher:'حسرت',price:978540000000},
  {id:4,title:'لجبازی کاربردی',writer:'اصراریان',publisher:'همیشه حق با منه',price: 23477000000 },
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

