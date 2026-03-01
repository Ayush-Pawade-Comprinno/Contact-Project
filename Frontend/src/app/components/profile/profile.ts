import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <--- 1. Import ChangeDetectorRef
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {

  firstname: string = '';
  lastname: string = '';
  email: string = '';
  
  message: string = '';
  errorMessage: string = '';

  // 2. Inject ChangeDetectorRef in the constructor
  constructor(
    private http: HttpClient, 
    private router: Router,
    private cd: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  loadUserProfile() {
    const token = localStorage.getItem('token');
    
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    this.http.get<any>('http://localhost:8080/api/user', { headers: this.getHeaders() })
      .subscribe({
        next: (data) => {
          console.log('Backend Data:', data);

          this.email = data.email || '';

          // Handle First Name
          if (data.firstname) {
            this.firstname = data.firstname;
          } else if (data.firstName) {
            this.firstname = data.firstName;
          }

          // Handle Last Name
          if (data.lastname) {
            this.lastname = data.lastname;
          } else if (data.lastName) {
            this.lastname = data.lastName;
          }

          // 3. FORCE ANGULAR TO UPDATE THE SCREEN IMMEDIATELY
          this.cd.detectChanges(); 
        },
        error: (error) => {
          console.error('Error fetching profile', error);
          if (error.status === 403 || error.status === 401) {
            this.router.navigate(['/login']);
          }
        }
      });
  }

  onUpdateProfile() {
    const updateData = {
      firstname: this.firstname,
      lastname: this.lastname
    };

    this.http.put('http://localhost:8080/api/user', updateData, { headers: this.getHeaders() })
      .subscribe({
        next: () => {
          this.message = 'Profile updated successfully!';
          this.errorMessage = '';
          this.cd.detectChanges(); // Update screen to show success message immediately
          
          setTimeout(() => {
            this.message = '';
            this.cd.detectChanges(); // Update screen to hide message
          }, 3000);
        },
        error: (error) => {
          console.error('Update failed', error);
          this.errorMessage = 'Failed to update profile.';
          this.cd.detectChanges(); // Update screen to show error
        }
      });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}