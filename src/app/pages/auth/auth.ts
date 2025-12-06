import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from './services/auth-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

declare const bootstrap: any;

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth implements AfterViewInit {
  user = {
    username: '',
    password: ''
  };
  isLogin = true;
   private tooltips: any[] = [];

  constructor(private authService: AuthService, private router: Router) {}

  ngAfterViewInit(): void {
    this.initTooltips();
  }

  private initTooltips(): void {
    try {
      // dispose old instances first (if any)
      this.tooltips.forEach(t => t.dispose && t.dispose());
      this.tooltips = [];

      const nodes = Array.from(
        document.querySelectorAll('[data-bs-toggle="tooltip"]')
      );
      nodes.forEach((el: any) => this.tooltips.push(new bootstrap.Tooltip(el)));
    } catch {
      // no-op if bootstrap isn't available (prevents errors in tests)
    }
  }

  toggleForm(): void {
    this.isLogin = !this.isLogin;
    this.user = { username: '', password: '' };
    // re-init tooltips after view updates
    setTimeout(() => this.initTooltips());
  }

  onSubmit(): void {
    const username = (this.user.username || '').trim();
    const password = (this.user.password || '').trim();

    // SweetAlert validations
    if (!username && !password) {
      Swal.fire({
        icon: 'warning',
        title: 'Username & Password required',
        text: 'Both fields are empty. Please fill them.',
        confirmButtonText: 'OK'
      });
      return;
    }
    if (!username) {
      Swal.fire({
        icon: 'warning',
        title: 'Username required',
        text: 'Please enter your username.',
        confirmButtonText: 'OK'
      });
      return;
    }
    if (!password) {
      Swal.fire({
        icon: 'warning',
        title: 'Password required',
        text: 'Please enter your password.',
        confirmButtonText: 'OK'
      });
      return;
    }

    // pass trimmed values to API
    this.user.username = username;
    this.user.password = password;

    if (this.isLogin) {
      this.handleLogin();
    } else {
      this.handleRegister();
    }
  }

  handleRegister(): void {
    Swal.fire({
      title: 'Registering...',
      didOpen: () => Swal.showLoading(),
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false
    });

    this.authService.register(this.user).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Registration successful',
          timer: 1200,
          showConfirmButton: false
        });
        this.isLogin = true;
        this.user = { username: '', password: '' };
        setTimeout(() => this.initTooltips());
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Registration failed',
          text: (err?.error && (err.error.message || err.error)) || 'Please try again.'
        });
      }
    });
  }

  handleLogin(): void {
    Swal.fire({
      title: 'Signing in...',
      didOpen: () => Swal.showLoading(),
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false
    });

    this.authService.login(this.user).subscribe({
      next: (res: any) => {
        try {
          if (res?.token) {
            localStorage.setItem('authToken', res.token);
          }
        } catch (e) {
          console.warn('Token storage failed:', e);
        }

        Swal.fire({
          icon: 'success',
          title: 'Welcome!',
          timer: 800,
          showConfirmButton: false,
          willClose: () => this.router.navigate(['/school-dashboard'])
        });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Login failed',
          text: (err?.error && (err.error.message || err.error)) || 'Invalid credentials.'
        });
      }
    });
  }
}