import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { injectMutation } from '@tanstack/angular-query-experimental';
import { distinctUntilChanged } from 'rxjs';

import { NotificationService } from '@core/services/notification.service';
import { MeetingRoomBookingService } from '@features/meeting-room-booking/data-access/meeting-room-booking.service';

import { FieldErrorComponent } from "@shared/components/field-error/field-error.component";

import { useDepartments, useRooms } from '@shared/data-access/options/options.queries';

import { CreationBookingRecord } from '@features/meeting-room-booking/data-access/meeting-room-booking.types';

enum Step { ROOM, DATE, DETAILS, CONFIRM }

type RoomAvailabilityState =  'idle' | 'checking' | 'available' | 'not_available' | 'error';

@Component({
  selector: 'app-booking-form',
  imports: [CommonModule, TranslocoModule, ReactiveFormsModule, FieldErrorComponent],
  templateUrl: './booking-form.component.html',
  styleUrl: './booking-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingFormComponent {
  submit = input.required<(result: any) => void>();

  step = signal<Step>(Step.ROOM);
  availability = signal<RoomAvailabilityState>('idle');
  isMutating = signal<boolean>(false);

  private fb = inject(FormBuilder);
  private service = inject(MeetingRoomBookingService);
  private notification = inject(NotificationService);

  public readonly Step = Step;
  public readonly rooms = useRooms();
  public readonly departments = useDepartments();
  private readonly createBooking = injectMutation(() => ({
    mutationFn: (body: CreationBookingRecord) => this.service.createBooking(body),
    onError: () => {
      this.notification.tError('booking.toast.error');
      this.isMutating.set(false);
    },
    onSuccess: (reference: string) => {
      this.notification.tSuccess('booking.toast.created', { folio: reference });
      this.isMutating.set(false);
      this.submit()(true);
    },
  }));

  form = this.fb.group({
    // step 1
    roomId: ['', [Validators.required]],

    // step 2
    date: ['', [Validators.required]],
    start: ['', [Validators.required]],
    end: ['', [Validators.required]],

    // step 3
    requester: ['', [Validators.required, Validators.max(120)]],
    title: ['', [Validators.required, Validators.minLength(3)]],
    departmentId: ['', [Validators.required]],
    description: [''],
  }, { validators: [this.timeRangeValidator] });

  constructor() {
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

  canNextStep1() {
    return this.form.controls.roomId.valid;
  }

  canNextStep2() {
    const dateOk = this.form.controls.date.valid;
    const startOk = this.form.controls.start.valid;
    const endOk = this.form.controls.end.valid;
    const rangeOk = !this.form.errors?.['timeRange'];
    return dateOk && startOk && endOk && rangeOk && this.availability() === 'available';
  }

  canNextStep3() {
    // valida solo los campos del step 3 (no todo el form si quieres)
    const c = this.form.controls;
    return c.requester.valid && c.title.valid && c.departmentId.valid;
  }

  goNext() {
    const currentStep = this.step();
    if (currentStep === this.Step.ROOM) {
      this.form.controls.roomId.markAsTouched();
      if (this.canNextStep1()) this.step.set(this.Step.DATE);
      return;
    }
    if (currentStep === this.Step.DATE) {
      this.form.controls.date.markAsTouched();
      this.form.controls.start.markAsTouched();
      this.form.controls.end.markAsTouched();
      if (this.canNextStep2()) this.step.set(this.Step.DETAILS);
      return;
    }
    if (currentStep === this.Step.DETAILS) {
      this.form.controls.requester.markAsTouched();
      this.form.controls.title.markAsTouched();
      this.form.controls.departmentId.markAsTouched();
      if (this.canNextStep3()) this.step.set(this.Step.CONFIRM);
      return;
    }
  }

  goBack() {
    const currentStep = this.step();
    if (currentStep === this.Step.DATE) this.step.set(this.Step.ROOM);
    if (currentStep === this.Step.DETAILS) this.step.set(this.Step.DATE);
    if (currentStep === this.Step.CONFIRM) this.step.set(this.Step.DETAILS);
  }

  roomId = toSignal(
    this.form.controls.roomId.valueChanges.pipe(distinctUntilChanged()),
    { initialValue: this.form.controls.roomId.value }
  );

  departmentId = toSignal(
    this.form.controls.departmentId.valueChanges.pipe(distinctUntilChanged()),
    { initialValue: this.form.controls.departmentId.value }
  );

  selectedRoom = computed(() => {
    const id = this.roomId();
    const rooms = this.rooms.data() || [];
    return rooms.find(r => r.id === Number(id)) ?? null;
  });

  selectedDepartment = computed(() => {
    const id = this.departmentId();
    const departments = this.departments.data() || [];
    return departments.find(r => r.id === Number(id)) ?? null;
  });

  checkAvailability() {
    if (!this.form.controls.roomId.valid) return;
    if (!this.form.controls.date.valid || !this.form.controls.start.valid || !this.form.controls.end.valid) return;
    if (this.form.errors?.['timeRange']) return;

    this.availability.set('available');

    // const { date, start, end, roomId } = this.form.getRawValue();

    // const startAt = new Date(`${date}T${start}:00`);
    // const endAt = new Date(`${date}T${end}:00`);
    // this.service.checkAvailability(Number(roomId!), startAt, endAt)
    //   .then(ok => this.availability.set(ok ? 'available' : 'not_available'))
    //   .catch(() => this.availability.set('error'));
  }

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

    const { date, start, end, ...rest } = this.form.getRawValue();

    const startsAt = new Date(`${date}T${start}:00`);
    const endsAt = new Date(`${date}T${end}:00`);

    this.createBooking.mutate({
      roomId: Number(rest.roomId),
      departmentId: Number(rest.departmentId),
      title: rest.title!,
      description: rest.description!,
      requester: rest.requester!,
      startsAt,
      endsAt
    });
  }

  onCancel() {
    this.submit()(null);
  }
}
