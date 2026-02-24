import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { NotificationService } from '@core/services/notification.service';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, TranslocoModule],
  templateUrl: './login-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private notification = inject(NotificationService);
  private router = inject(Router);

  loading = signal(false);
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();
    try {
      this.form.disable();
      this.loading.set(true);

      await this.auth.login(email, password);

      this.notification.tSuccess('auth.toast.welcome');
      this.router.navigateByUrl('/management');
    } catch (error: any) {
      if (error.status === 401) {
        this.notification.tError('auth.toast.invalid_credentials');
      } else {
        this.notification.tError('core.errors.unexpected');
      }
    } finally {
      this.loading.set(false);
      this.form.enable();
    }
  }

  get email() { return this.form.controls.email; }
  get password() { return this.form.controls.password; }
}
