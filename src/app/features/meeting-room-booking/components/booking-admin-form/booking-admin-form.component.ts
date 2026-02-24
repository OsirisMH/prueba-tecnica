import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { injectMutation } from '@tanstack/angular-query-experimental';
import { addMinutes } from 'date-fns/addMinutes';
import { isBefore } from 'date-fns/isBefore';

import { NotificationService } from '@core/services/notification.service';
import { MeetingRoomBookingService } from '@features/meeting-room-booking/data-access/meeting-room-booking.service';

import { FieldErrorComponent } from '@shared/components/field-error/field-error.component';

import { useDepartments, useRooms } from '@shared/data-access/options/options.queries';

import {
  BookingStatus,
  UpdateBookingRecord,
} from '@features/meeting-room-booking/data-access/meeting-room-booking.types';
import { useBookingByReference } from '@features/meeting-room-booking/data-access/meeting-room-booking.queries';

@Component({
  selector: 'app-booking-admin-form',
  imports: [CommonModule, TranslocoModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './booking-admin-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingAdminFormComponent {
  submit = input.required<(result: any) => void>();
  reference = input.required<string>();

  isMutating = signal<boolean>(false);
  isCheckingAvailability = signal<boolean>(false);

  private fb = inject(FormBuilder);
  private service = inject(MeetingRoomBookingService);
  private notification = inject(NotificationService);

  public readonly rooms = useRooms();
  public readonly departments = useDepartments();
  public readonly booking = useBookingByReference(this.reference);

  private readonly updateBooking = injectMutation(() => ({
    mutationFn: (body: UpdateBookingRecord) => this.service.updateBooking(body),
    onError: (err: any) => {
      if (err.error.code === 'CONFLICT') {
        this.notification.tError('booking.toast.conflict');
      }
      this.isMutating.set(false);
    },
    onSuccess: () => {
      this.notification.tSuccess('booking.toast.updated');
      this.isMutating.set(false);
      this.submit()(true);
    },
  }));

  form = this.fb.group(
    {
      reference: ['', [Validators.required]],
      roomId: ['', [Validators.required]],
      startsAt: ['', [Validators.required]],
      endsAt: ['', [Validators.required]],
      requester: ['', [Validators.required, Validators.max(120)]],
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      departmentId: ['', [Validators.required]],
      statusId: [0, [Validators.required]],
      cancellationReason: [''],
    },
    { validators: [this.timeRangeValidator, this.startWithGraceValidator(30)] },
  );

  constructor() {
    effect(() => {
      const booking = this.booking.data();
      if (!booking) return;

      this.form.patchValue({
        reference: booking.reference,
        roomId: booking.roomId.toString(),
        startsAt: this.toDateTimeLocal(booking.startsAt),
        endsAt: this.toDateTimeLocal(booking.endsAt),
        requester: booking.requester,
        title: booking.title,
        description: booking.description,
        departmentId: booking.departmentId.toString(),
        statusId: booking.statusId,
        cancellationReason: booking.cancellationReason,
      });

      this.form.controls.reference.disable();
    });

    effect(() => {
      const loading = this.rooms.isFetching();
      if (loading) {
        this.form.disable({ emitEvent: false });
      } else {
        this.form.enable({ emitEvent: false });
      }
    });
  }

  private timeRangeValidator(group: any) {
    const start = group.get('start')?.value;
    const end = group.get('end')?.value;
    if (!start || !end) return null;
    return end > start ? null : { timeRange: true };
  }

  private startWithGraceValidator(graceMinutes = 30) {
    return (group: any) => {
      const date = group.get('date')?.value;
      const startTime = group.get('start')?.value;

      if (!date || !startTime) return null;

      // Construimos Date real combinando fecha + hora
      const startsAt = new Date(`${date}T${startTime}`);

      const now = new Date();
      const minAllowed = addMinutes(now, -graceMinutes);

      if (isBefore(startsAt, minAllowed)) {
        return { startTooOld: { graceTime: graceMinutes } };
      }

      return null;
    };
  }

  public readonly BookingStatus = BookingStatus;

  statuses = [
    { id: BookingStatus.Approved, name: 'Aprobado' },
    { id: BookingStatus.Pending, name: 'Pendiente' },
    { id: BookingStatus.Rejected, name: 'Rechazado' },
    { id: BookingStatus.Cancelled, name: 'Cancelado' },
  ];

  today = computed(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  });

  onSubmit() {
    this.isMutating.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    this.updateBooking.mutate({
      id: 0,
      roomId: Number(values.roomId),
      departmentId: Number(values.departmentId),
      title: values.title!,
      description: values.description!,
      requester: values.requester!,
      startsAt: new Date(values.startsAt!),
      endsAt: new Date(values.endsAt!),
      statusId: values.statusId!,
      reference: values.reference!,
      cancellationReason: values.cancellationReason
    });
  }

  onCancel() {
    this.submit()(null);
  }

  toDateTimeLocal(value: unknown): string {
    if (!value) return '';

    // Si ya es string tipo "2026-02-24T10:30"
    if (typeof value === 'string') {
      // Si ya tiene formato correcto
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) {
        return value;
      }

      // Intentar parsear ISO
      const parsed = new Date(value);
      if (!isNaN(parsed.getTime())) {
        return this.formatDate(parsed);
      }

      return '';
    }

    // Si es Date
    if (value instanceof Date) {
      if (isNaN(value.getTime())) return '';
      return this.formatDate(value);
    }

    return '';
  }

  private formatDate(date: Date): string {
    const pad = (n: number) => n.toString().padStart(2, '0');

    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }
}
