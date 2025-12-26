import { Routes } from '@angular/router';
import { Login } from './+public/pages/login/login';
import { Privatetemplate } from './+private/privatetemplate/privatetemplate';
import { Books } from './+private/books/books';
import { Members } from './+private/members/members';
import { Borrows } from './+private/borrows/borrows';
import { Dashborad } from './+private/dashborad/dashborad';
import { Reports } from './+private/reports/reports';

export const routes: Routes = [
    {path:'login',component:Login},
    {path:'private',component:Privatetemplate,children:[
    {path:'books',component:Books},
    {path:'members',component:Members},
    {path:'borrows',component:Borrows},
    {path:'dashboard',component:Dashborad},
    {path:'reports',component:Reports},
    {path:'',redirectTo:'dashboard',pathMatch:'prefix'},
    {path:'**',redirectTo:'dashboard'}
    ]},
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'**',redirectTo:'login'}

];

