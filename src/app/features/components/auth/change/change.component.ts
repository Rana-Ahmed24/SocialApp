import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-change',
  imports: [ReactiveFormsModule],
  templateUrl: './change.component.html',
  styleUrl: './change.component.css',
})
export class ChangeComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  changeForm!: FormGroup;
  mismatch: boolean = false;
  errMsg: string = '';

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.changeForm = this.fb.group(
      {
        password: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
            ),
          ],
        ],
        newPassword: [
          '',
          [
            Validators.required,
            Validators.pattern(
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
            ),
          ],
        ],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.confirmpassword }
    );
  }

  confirmpassword(g: AbstractControl) {
    return g.get('newPassword')?.value === g.get('confirmPassword')?.value
      ? null
      : { mismatch: true };
  }

  onSubmit(): void {
    if (this.changeForm.valid) {
      let body: object = {
        password: this.changeForm.get('password')?.value,
        newPassword: this.changeForm.get('newPassword')?.value,
      };
      this.auth.changePassword(body).subscribe({
        next: (res: any) => {
          if (res.message === 'success') {
            this.mismatch = false;
            this.errMsg = '';
            console.log('Password changed successfully');
            localStorage.removeItem('token');

            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1000);
          }
        },
        error: (err: any) => {
          this.errMsg = err.error.message;
        },
      });
    } else {
      this.changeForm.markAllAsTouched();
      this.errMsg = 'Please fill in all required fields correctly.';
    }
  }
}
