import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';

import { NotificationService } from '@core/services/notification.service';

import { FieldErrorComponent } from "@shared/components/field-error/field-error.component";

@Component({
  selector: 'app-booking-form',
  imports: [CommonModule, TranslocoModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingFormComponent {
  submit = input.required<(result: any) => void>();

  // private dialogRef = inject(DialogRef);
  private fb = inject(FormBuilder);
  private toast = inject(NotificationService);

  // capacity

  form = this.fb.group({
    roomId: ['es', [Validators.required]],
    departmentId: ['es', [Validators.required]],
    start: ['', [Validators.required]],
    end: ['', [Validators.required]],
    requester: ['', [Validators.required, Validators.minLength(10)]],
    email: ['', [Validators.required, Validators.email]],
    notes: ['']
  })

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();

    this.submit()(payload);
    this.toast.tSuccess('booking.toast.created')
  }

  onCancel() {
    this.submit()(null);
  }
}
