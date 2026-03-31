import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  user = { name: '', email: '', phone: '', password: '' };
  message = '';
  error = '';

  constructor(private http: HttpClient) {}

  register() {
    this.message = '';
    this.error = '';
    if (!this.user.name || !this.user.email || !this.user.password) {
      this.error = 'Please fill all required fields.';
      return;
    }
    this.http.post('http://localhost:3006/register', this.user).subscribe({
      next: (res: any) => {
        this.message = res.message || 'Registered Successfully!';
        this.user = { name: '', email: '', phone: '', password: '' };
      },
      error: () => {
        this.error = 'Registration failed. Please try again.';
      }
    });
  }
}
