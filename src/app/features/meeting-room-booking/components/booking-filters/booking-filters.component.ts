import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { startOfMonth, endOfMonth } from 'date-fns'

import { useDepartments, useRooms } from '@shared/data-access/options/options.queries';
import { BookingFilters, BookingStatus } from '@features/meeting-room-booking/data-access/meeting-room-booking.types';

type Status = 'all' | BookingStatus;

@Component({
  selector: 'app-booking-filters',
  imports: [ReactiveFormsModule, CommonModule, TranslocoModule],
  templateUrl: './booking-filters.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingFiltersComponent {
  onSearch = output<BookingFilters>()
  snapshotDate = new Date();
  statusTab = signal<Status>('all');

  public readonly Status = BookingStatus;
  private fb = inject(FormBuilder);

  rooms = useRooms();
  departments = useDepartments();

  form = this.fb.group({
    search: [''],
    startsAt: [startOfMonth(this.snapshotDate)],
    endsAt: [endOfMonth(this.snapshotDate)],
    roomId: [null as number | null],
    departmentId: [null as number | null],
    statusId: [null as number | null],
  });


  setStatusTab(v: Status) {
    this.statusTab.set(v);
    this.form.controls.statusId.setValue(v === 'all' ? null : v)
    this.onSearch.emit({ statusId: v === 'all' ? undefined : v })
  }

  onClear() {
    this.form.reset();
    this.onSubmit();
  }

  onSubmit() {
    const formValue = this.form.getRawValue()
    this.onSearch.emit({
      search: formValue.search ?? undefined,
      roomId: formValue.roomId ?? undefined,
      departmentId: formValue.departmentId ?? undefined,
      statusId: formValue.statusId ?? undefined,
      startsAt: formValue.startsAt ?? undefined,
      endsAt: formValue.endsAt ?? undefined,
    })
  }
}
