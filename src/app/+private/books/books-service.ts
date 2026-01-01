import { Injectable,OnInit } from '@angular/core';
import { bookItem } from './books';
import { BaseService } from '../../+public/+shared/+base/base-service';

@Injectable({
  providedIn: 'root',
})
export class BooksService extends BaseService<bookItem> {
   override data:bookItem[]=[
  {id:1,title:'هنر حرفه ای غر زدن',writer:'اعتراض الدوله',publisher:'همینی که هست',price:678900000},
  {id:2,title:'شاخ بازی های روزمره',writer:'دکتر جدی نگیر',publisher:'چاپخانه لبخند اجباری',price:890000000},
  {id:3,title:'بقا در جمع فامیل فضول',writer:'نجات یافته باشی',publisher:'حسرت',price:978540000000},
  {id:4,title:'لجبازی کاربردی',writer:'اصراریان',publisher:'همیشه حق با منه',price: 23477000000 },
  ];
  override update(destination: bookItem, source: bookItem): void {
          destination.title=source.title;
          destination.writer=source.writer;
          destination.publisher=source.publisher;
          destination.price=source.price;
  }
  }

