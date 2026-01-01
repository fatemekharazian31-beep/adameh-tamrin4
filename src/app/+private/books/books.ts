import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BooksService } from './books-service';
import { inject } from '@angular/core';
import { Thing } from '../../+public/+shared/+base/base-thing';

@Component({
  selector: 'app-books',
  imports: [FormsModule],
  templateUrl: './books.html',
  styleUrl: './books.scss',
})
export class Books {
save() {
  if(this.state=='add') {
  this.booksService.add(this.item);
  }
  else if(this.state=='edit') {
  this.booksService.edit(this.item);
  }
  else if(this.state=='remove') {
  this.booksService.remove(this.item);
  }
  this.dataRefresh();
  this.state='list';
}
ngOnInit(): void {
this.dataRefresh();
}
data:bookItem[]=[];
item:bookItem={
  title:'',
  writer:'',
  publisher:'',
};

private booksService = inject(BooksService);
state:string='list';
dataRefresh(){
  this.data=this.booksService.list();
}
add() {
  this.state='add';
  this.item={
  title:'',
  writer:'',
  publisher:'',
  };
}
edit(book:bookItem){
  this.item={...book};
  this.state='edit';
}
remove(book: bookItem){
  this.item={...book};
  this.state='remove';
}
cancel(){
  this.state='list';
}
}
export interface bookItem extends Thing{
  title:string;
  writer:string;
  publisher:string;
  price?:number;
}


