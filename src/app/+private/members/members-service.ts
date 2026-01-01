import { Injectable,OnInit } from '@angular/core';
import { membersitem } from './members';
import { BaseService } from '../../+public/+shared/+base/base-service';

@Injectable({
  providedIn: 'root',
})
export class MembersService extends BaseService<membersitem> {
    override data:membersitem[]=[
    {id:1,name:'قول',family:'میدمیان',tel:'88888' ,adress:'کوچه قولای نصفه، پلاک شاید'},
    {id:2,name:'دودوتا',family:'چهارتا',tel:'99999' ,adress:'خیابان حساب کتابهای اشتباهی'},
    {id:3,name:'همیشه',family:'حق با من',tel:'7777', adress:'خیابان بحث های بی پایان'},
    {id:4,name:'کوتاه',family:'نمیام پور',tel:'1234567890' ,adress:'میدان لج کردن، خیابان همینه که هست' },
    ];
    override update(destination: membersitem, source: membersitem): void {
      destination.name=source.name;
      destination.family=source.family;
      destination.tel=source.tel;
      destination.adress=source.adress;
    }
}
