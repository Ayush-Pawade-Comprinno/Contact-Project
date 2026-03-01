import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import YOUR specific component names
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Dashboard } from './components/dashboard/dashboard';
import { ContactForm } from './components/contact-form/contact-form';
import { Profile } from './components/profile/profile';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  
  { path: 'dashboard', component: Dashboard },
  { path: 'profile', component: Profile },
  
  { path: 'contact-form', component: ContactForm },       // ← changed
  { path: 'contact-form/:id', component: ContactForm },   // ← changed

  { path: '**', redirectTo: 'login' }

  

  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }