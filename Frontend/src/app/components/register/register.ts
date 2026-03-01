import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  firstname = '';
  lastname = '';
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  onRegister() {
    const registerData = {
      firstname: this.firstname,
      lastname: this.lastname,
      email: this.email,
      password: this.password
    };

    this.http.post('http://localhost:8080/api/auth/register', registerData)
      .subscribe({
        next: (response: any) => {
          console.log('Registration successful', response);
          
          // Save token and go to dashboard
          localStorage.setItem('token', response.token);
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          console.error('Registration failed', error);
          alert('Registration failed! Try a different email.');
        }
      });
  }
}