import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-privatetemplate',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './privatetemplate.html',
  styleUrl: './privatetemplate.scss',
})
export class Privatetemplate {
router=inject(Router);
  logoff(){
    sessionStorage.clear();
    localStorage.removeItem('auth-token');
    this.router.navigateByUrl('/login');
  }
}



  

