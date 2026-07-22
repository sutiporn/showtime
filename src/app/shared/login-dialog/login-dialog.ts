import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Auth } from '../../core/services/auth';
@Component({
  selector: 'app-login-dialog',
  standalone: false,
  templateUrl: './login-dialog.html',
  styleUrl: './login-dialog.css',
})
export class LoginDialog {
  constructor(
    private auth: Auth
  ) { }
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<LoginDialog>);
  hidePassword = true;
  loading = false;

  form = this.fb.group({

    username: this.fb.nonNullable.control(
      '',
      Validators.required
    ),

    password: this.fb.nonNullable.control(
      '',
      Validators.required
    ),

    remember: this.fb.nonNullable.control(false)

  });
  login() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;

    // เรียก API Login
    this.auth.login(this.form.getRawValue()).subscribe({

      next: (res) => {
        this.dialogRef.close(res);
      },

      error: () => {

        alert("Username หรือ Password ไม่ถูกต้อง");

      }

    });

    setTimeout(() => {

      this.loading = false;

      this.dialogRef.close(this.form.value);

    }, 1000);

  }

  close() {
    this.dialogRef.close();
  }
}
