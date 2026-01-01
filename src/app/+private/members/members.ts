import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MembersService} from './members-service';
import { Thing } from '../../+public/+shared/+base/base-thing';

@Component({
  selector: 'app-members',
  imports: [FormsModule],
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members {
members: any;
save() {
  if(this.state=='add') {
  this.membersService.add(this.item);
  }
  else if(this.state=='edit') {
  this.membersService.edit(this.item);
  }
  else if(this.state=='remove') {
  this.membersService.remove(this.item);
  }
  this.dataRefresh();
  this.state='list';
}
ngOnInit(): void {
this.dataRefresh();
}
data:membersitem[]=[];
item:membersitem={
  name: '',
  family: '',
  adress: '',
  tel: '',
  id: 0
};

private membersService = inject(MembersService);
state:string='list';
dataRefresh(){
  this.data=this.membersService.list();
}
add() {
  this.state='add';
  this.item={
  name:'',
  family:'',
  adress:'',
  tel:'',
  id:0
  };
}
edit(members:membersitem){
  this.item={...members};
  this.state='edit';
}
remove(members: membersitem){
  this.item={...members};
  this.state='remove';
}
cancel(){
  this.state='list';
}
}
export interface membersitem extends Thing{
  name:string;
  family:string;
  tel:string;
  adress:string;
}


