import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // Import ChangeDetectorRef
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  contacts: any[] = [];
  currentPage: number = 0;
  totalPages: number = 0;
  totalElements: number = 0;
  pageSize: number = 5;

  constructor(
    private http: HttpClient, 
    private router: Router,
    private cd: ChangeDetectorRef // Inject ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  // Helper for Token
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  loadContacts() {
    // 1. Check if we are logged in
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const url = `http://localhost:8080/api/contacts?page=${this.currentPage}&size=${this.pageSize}`;

    this.http.get<any>(url, { headers: this.getHeaders() })
      .subscribe({
        next: (response) => {
          console.log('Contacts Data from Backend:', response); // <--- CHECK CONSOLE (F12)

          this.contacts = response.content;
          this.totalPages = response.totalPages;
          this.totalElements = response.totalElements;
          
          // 2. Force screen update
          this.cd.detectChanges();
        },
        error: (err) => {
          console.error('Error loading contacts', err);
          if (err.status === 403 || err.status === 401) {
            this.logout();
          }
        }
      });
  }

  changePage(delta: number) {
    this.currentPage += delta;
    this.loadContacts();
  }

  deleteContact(id: number) {
    if(confirm("Are you sure you want to delete this contact?")) {
      this.http.delete(`http://localhost:8080/api/contacts/${id}`, { headers: this.getHeaders() })
        .subscribe({
          next: () => {
            // Reload page to current page
            this.loadContacts();
          },
          error: (err) => {
            console.error(err);
            alert("Error deleting contact");
          }
        });
    }
  }

  deleteAllContacts() {
    if(confirm("Are you sure you want to delete ALL contacts? This cannot be undone.")) {
      this.http.delete('http://localhost:8080/api/contacts', { headers: this.getHeaders() })
        .subscribe({
          next: () => {
            this.currentPage = 0;
            this.loadContacts();
          },
          error: (err) => {
            console.error(err);
            alert("Error deleting all contacts");
          }
        });
    }
}

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}