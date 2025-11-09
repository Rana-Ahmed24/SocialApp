import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  loginForm!: FormGroup;
  errMsg: string = '';

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/),
        ],
      ],
    });
  }
  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.loginForm(this.loginForm.value).subscribe({
        next: (res: any) => {
          if (res.message === 'success') {
            localStorage.setItem('token', res.token);
            setTimeout(() => {
              this.router.navigate(['/timeline']);
            }, 1000);
            this.errMsg = '';
          }
        },
        error: (err) => {
          console.error('Login failed:', err);
          this.errMsg = err.error?.message || 'Something went wrong!';
        },
      });
    } else {
      this.errMsg = 'Please fill in all required fields correctly.';
    }
  }
}
