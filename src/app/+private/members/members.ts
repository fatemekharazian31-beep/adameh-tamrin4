import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MembersService} from './members-service';
import { Thing } from '../../+public/+shared/+base/base-thing';
import { BaseCrudPage } from '../../+public/+shared/+base/base-crud-pages';
import { BaseService } from '../../+public/+shared/+base/base-service';
import { BaseCrudComponent, column } from "../../+public/+shared/+base/base-crud-component/base-crud-component";

@Component({
  selector: 'app-members',
  imports: [FormsModule, BaseCrudComponent],
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members extends BaseCrudPage<membersitem>  implements OnInit {
ngOnInit(): void {
  this.item={
    name:'',
    family:'',
    tel:'',
    adress:''
     }
  this.dataRefresh();
}
override setService=inject(MembersService);
override addprepair(): void {
  this.item={
    name:'',
    family:'',
    tel:'',
    adress:''
  }
}
membercolumns:column[]=[
  {field:'id',title:'شناسه'},
  {field:'name',title:'نام'},
  {field:'family',title:'نام خانوادگی'},
  {field:'tel',title:'تماس'},
  {field:'adress',title:'آدرس'},
]
}
export interface membersitem extends Thing{
  name:string;
  family:string;
  tel:string;
  adress:string;
}


