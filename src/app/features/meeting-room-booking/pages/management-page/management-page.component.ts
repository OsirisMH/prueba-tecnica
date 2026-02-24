import { ChangeDetectionStrategy, Component, computed, inject, signal, TemplateRef } from '@angular/core';
import { BookingTableComponent } from "@features/meeting-room-booking/components/booking-table/booking-table.component";
import { BookingFiltersComponent } from "@features/meeting-room-booking/components/booking-filters/booking-filters.component";
import { BookingFilters } from '@features/meeting-room-booking/data-access/meeting-room-booking.types';
import { useAdminBookingsQuery } from '@features/meeting-room-booking/data-access/meeting-room-booking.queries';

@Component({
  selector: 'app-management-page',
  imports: [BookingTableComponent, BookingFiltersComponent],
  templateUrl: './management-page.component.html',
  styleUrl: './management-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagementPageComponent {

  filters = signal<BookingFilters | {}>({});
  readonly bookingsQuery = useAdminBookingsQuery(this.filters);
  readonly bookings = computed(() => this.bookingsQuery.data() || []);

  setFilters(filters: BookingFilters) {
    this.filters.update((prv) => ({ ...prv, ...filters }))
  }
}
