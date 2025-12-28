import { Injectable,OnInit } from '@angular/core';
import { membersitem } from './members';

@Injectable({
  providedIn: 'root',
})
export class MembersService {
    private data:membersitem[]=[
    {id:1,name:'قول',family:'میدمیان',tel:'88888' ,adress:'کوچه قولای نصفه، پلاک شاید'},
    {id:2,name:'دودوتا',family:'چهارتا',tel:'99999' ,adress:'خیابان حساب کتابهای اشتباهی'},
    {id:3,name:'همیشه',family:'حق با من',tel:'7777', adress:'خیابان بحث های بی پایان'},
    {id:4,name:'کوتاه',family:'نمیام پور',tel:'1234567890' ,adress:'میدان لج کردن، خیابان همینه که هست' },
    ];
    // تابعی که لیست اعضا هارا تحویل می دهد
    // فعلا با داده ماک کار می کند در آینده باید از بک اند داده دریافت کند
    list(){
      return [...this.data];
    }
    // یه تابع که اعضا به عنوان پارامتر دریافت و به لیست اعضا ها اضافه می کند
    add(item:membersitem){
      this.data.push(item);
    }
    
    edit(item:membersitem) {
      const index=this.data.findIndex(b=>b.id==item.id);
      if(index!=-1) {
        this.data[index].name=item.name;
        this.data[index].family=item.family;
        this.data[index].tel=item.tel;
        this.data[index].adress=item.adress;
      }
    }
     remove(item:membersitem) {
        this.data=this.data.filter(b=>b.id!=item.id);
      }
}
