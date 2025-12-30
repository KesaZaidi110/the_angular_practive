import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { ReactiveForm } from './reactive-form/reactive-form';
import { Form } from './form/form';
import { Home } from './home/home';
import { Event } from './event/event';

export const routes: Routes = [
     {path: 'home', redirectTo: '/home', pathMatch: 'full' },
    {path: 'signup', component: Signup, title: 'signup-page'},
    {path : 'login', component: Login, title: 'login-page'},
    {path: 'reactive-form', component: ReactiveForm, title: 'reactve-form'},
    {path: 'form', component: Form, title: 'template driven form'},
    {path: 'event', component: Event, title: 'Practice'}
      
     

];
