import { ChangeDetectionStrategy, Component, computed, effect, inject, signal, TemplateRef } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { CalendarMonthViewDay } from 'angular-calendar';
import { TranslocoModule } from '@jsverse/transloco';

import { BookingCalendarComponent } from '../../components/booking-calendar/booking-calendar.component';
import { BookingFiltersComponent } from "@features/meeting-room-booking/components/booking-filters/booking-filters.component";
import { BookingFormComponent } from "@features/meeting-room-booking/components/booking-form/booking-form.component";
import { ModalComponent } from '@shared/components/modal/modal.component';

import { useBookingsQuery } from '../../data-access/meeting-room-booking.queries';

import { BookingFilters } from '@features/meeting-room-booking/data-access/meeting-room-booking.types';

@Component({
  selector: 'app-calendar-page',
  imports: [BookingCalendarComponent, TranslocoModule, BookingFormComponent, BookingFiltersComponent],
  templateUrl: './calendar-page.component.html',
  styleUrl: './calendar-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex! flex-col min-h-0 min-w-0 h-full',
  },
})
export class CalendarPageComponent {
  private dialog = inject(Dialog);

  filters = signal<BookingFilters | {}>({});
  readonly bookingsQuery = useBookingsQuery(this.filters);
  readonly bookings = computed(() => this.bookingsQuery.data() || []);

  openModal(template: TemplateRef<any>, day?: CalendarMonthViewDay) {
    const ref = this.dialog.open(ModalComponent, {
      data: {
        template,
      }
    });

    ref.closed.subscribe((result) => {
      if (!result) return;
    });
  }

  setFilters(filters: BookingFilters) {
    this.filters.update((prv) => ({ ...prv, ...filters }))
  }
}
