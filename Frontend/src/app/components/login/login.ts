import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: false,  // This is the key fix
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    const loginData = {
      email: this.email,
      password: this.password
    };

    // Send data to Backend
    this.http.post('http://localhost:8080/api/auth/authenticate', loginData)
      .subscribe({
        next: (response: any) => {
          // If login is successful:
          console.log('Login successful!', response);
          
          // 1. Save the token in browser storage
          localStorage.setItem('token', response.token);
          
          // 2. Go to Dashboard
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          // If login fails:
          console.error('Login failed', error);
          alert('Invalid credentials! Please try again.');
        }
      });
  }
}