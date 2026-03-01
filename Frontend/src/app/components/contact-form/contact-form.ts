import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-contact-form',
  standalone: false,
  templateUrl: './contact-form.html',
  styleUrls: ['./contact-form.css']
})
export class ContactForm implements OnInit {

  contact: any = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    address: '',
    description: ''
  };

  isEditMode: boolean = false;
  currentId: any = null;
  serverErrors: string[] = []; // Holds error messages from backend

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    this.currentId = this.route.snapshot.paramMap.get('id');
    if (this.currentId) {
      this.isEditMode = true;
      this.loadContact(this.currentId);
    }
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  loadContact(id: number) {
    this.http.get<any>(`http://localhost:8080/api/contacts/${id}`, { headers: this.getHeaders() })
      .subscribe({
        next: (data) => {
          this.contact = {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phoneNumber: data.phoneNumber,
            address: data.address,
            description: data.description
          };
          this.cd.detectChanges();
        },
        error: (error) => {
          console.error('Error loading contact', error);
          alert('Could not load contact.');
          this.router.navigate(['/dashboard']);
        }
      });
  }

  onSubmit() {
    this.serverErrors = []; // Clear previous errors
    const payload = this.contact;

    if (this.isEditMode) {
      this.http.put(`http://localhost:8080/api/contacts/${this.currentId}`, payload, { headers: this.getHeaders() })
        .subscribe({
          next: () => {
            alert('Contact updated successfully!');
            this.router.navigate(['/dashboard']);
          },
          error: (error) => {
            console.error('Update failed', error);
            this.handleServerErrors(error);
          }
        });
    } else {
      this.http.post('http://localhost:8080/api/contacts', payload, { headers: this.getHeaders() })
        .subscribe({
          next: () => {
            alert('Contact added successfully!');
            this.router.navigate(['/dashboard']);
          },
          error: (error) => {
            console.error('Create failed', error);
            this.handleServerErrors(error);
          }
        });
    }
  }

  // Parses the error map from GlobalExceptionHandler into a list of strings
  handleServerErrors(error: any) {
    if (error.status === 400 && error.error) {
      // error.error is { firstName: "...", email: "..." } etc.
      this.serverErrors = Object.values(error.error) as string[];
    } else {
      this.serverErrors = ['Something went wrong. Please try again.'];
    }
    this.cd.detectChanges();
  }
}