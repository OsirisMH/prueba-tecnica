import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BookingCalendarComponent } from '../../components/booking-calendar/booking-calendar.component';
import { BookingListComponent } from "../../components/booking-list/booking-list.component";

@Component({
  selector: 'app-calendar-page',
  imports: [BookingCalendarComponent, BookingListComponent],
  templateUrl: './calendar-page.component.html',
  styleUrl: './calendar-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block min-h-0 min-w-0 h-full',
  },
})
export class CalendarPageComponent { }
