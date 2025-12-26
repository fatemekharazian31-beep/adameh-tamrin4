import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  router=inject(Router);
  message:string='';
loginForm:loginForm={
  username:'',
  password:'',
  keepme:false
};
check(){
  if(this.loginForm.username=='admin' && this.loginForm.password=='admin'){
    this.router.navigateByUrl('private')
  }
  else{
this.message=' نام کاربری یا کلمه عبور صحیح نیست '
  }
}
}
interface loginForm{
  username:string;
  password:string;
  keepme:boolean;
}
