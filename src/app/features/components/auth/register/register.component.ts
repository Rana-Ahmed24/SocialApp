import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  registerForm!: FormGroup;
  errMsg: string = '';
  subscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.registerForm = this.fb.group(
      {
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
            ),
          ],
        ],
        rePassword: ['', Validators.required],
        dateOfBirth: ['', Validators.required],
        gender: ['', Validators.required],
      },
      { validators: this.confirmPassword }
    );
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.subscription.unsubscribe();
      this.subscription = this.authService.registerForm(this.registerForm.value).subscribe({
        next: (res: any) => {
          if (res.message === 'success') {
            this.errMsg = '';
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1000);
          }
        },
        error: (err) => {
          console.error('Registration failed:', err);
          this.errMsg = err.error?.error || 'An unexpected error occurred.';
        },
      });
    } else {
      this.registerForm.markAllAsTouched();
      this.errMsg = 'Please fill in all required fields correctly.';
    }
  }

  confirmPassword(g: AbstractControl) {
    return g.get('password')?.value === g.get('rePassword')?.value ? null : { mismatch: true };
  }
}
