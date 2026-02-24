import { ChangeDetectionStrategy, Component, computed, effect, inject, signal, TemplateRef } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { CalendarMonthViewDay } from 'angular-calendar';

import { BookingCalendarComponent } from '../../components/booking-calendar/booking-calendar.component';
import { BookingListComponent } from "../../components/booking-list/booking-list.component";
import { useBookingsQuery } from '../../data-access/meeting-room-booking.queries';

import { ModalComponent } from '@shared/components/modal/modal.component';
import { BookingFormComponent } from "@features/meeting-room-booking/components/booking-form/booking-form.component";
import { TranslocoService } from '@jsverse/transloco';
import { BookingFiltersComponent } from "@features/meeting-room-booking/components/booking-filters/booking-filters.component";

@Component({
  selector: 'app-calendar-page',
  imports: [BookingCalendarComponent, BookingListComponent, BookingFormComponent, BookingFiltersComponent],
  templateUrl: './calendar-page.component.html',
  styleUrl: './calendar-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex! flex-col min-h-0 min-w-0 h-full',
  },
})
export class CalendarPageComponent {
  private dialog = inject(Dialog);
  private translocoService = inject(TranslocoService);

  readonly bookingsQuery = useBookingsQuery({ start: new Date('2026-01-01'), end: new Date('2026-04-01') });
  readonly bookings = computed(() => this.bookingsQuery.data() || []);

  _ = effect(() => {
    console.log(this.bookings())
  })

  openModal(template: TemplateRef<any>, day?: CalendarMonthViewDay) {
    const ref = this.dialog.open(ModalComponent, {
      data: {
        template,
      }
    });

    ref.closed.subscribe((result) => {
      if (!result) return; // cancel

      // result = payload que cerró el form (ya validado)
      // aquí llamas tu mutation / api:
      // this.createBookingMutation.mutate(result)
    });
}
}
