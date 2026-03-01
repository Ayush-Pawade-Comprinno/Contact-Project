import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

// Correct file name (dashes)
import { AppRoutingModule } from './app-routing-module';

// Correct Component names (based on your structure)
import { App } from './app';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Dashboard } from './components/dashboard/dashboard';
import { ContactForm } from './components/contact-form/contact-form';
import { Profile } from './components/profile/profile';

@NgModule({
  declarations: [
    App,
    Login,
    Register,
    Dashboard,
    ContactForm,
    Profile
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }