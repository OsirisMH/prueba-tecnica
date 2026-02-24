import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, inject, input, OnDestroy, output, signal } from '@angular/core';
import { Subject } from 'rxjs';
import { TranslocoModule } from '@jsverse/transloco';

import {
  DateAdapter,
  provideCalendar,
  CalendarPreviousViewDirective,
  CalendarTodayDirective,
  CalendarNextViewDirective,
  CalendarMonthViewComponent,
  CalendarWeekViewComponent,
  CalendarDayViewComponent,
  CalendarEvent,
  CalendarView,
  CalendarDatePipe,
  CalendarDateFormatter,
  CalendarMonthViewDay,
} from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

import { LanguageService } from '@core/services/language.service';

import { CustomDateFormatter } from '@features/meeting-room-booking/utils/CustomDateFormatter';
import { BookingListComponent } from "../booking-list/booking-list.component";

export enum BookingView {
  Month = 'month',
  Week = 'week',
  Day = 'day',
  List = 'list'
}

@Component({
  selector: 'app-booking-calendar',
  providers: [
    provideCalendar(
      { provide: DateAdapter, useFactory: adapterFactory },
      {
        dateFormatter: {
          provide: CalendarDateFormatter,
          useClass: CustomDateFormatter,
        },
      },
    ),
  ],
  imports: [
    CommonModule,
    CalendarPreviousViewDirective,
    CalendarTodayDirective,
    CalendarNextViewDirective,
    CalendarMonthViewComponent,
    CalendarWeekViewComponent,
    CalendarDayViewComponent,
    CalendarDatePipe,
    TranslocoModule,
    BookingListComponent
],
  templateUrl: './booking-calendar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block min-h-0 min-w-0 h-full',
  },
})
export class BookingCalendarComponent implements OnDestroy {
  private lang = inject(LanguageService);
  private cdr = inject(ChangeDetectorRef);

  readonly CalendarView = BookingView;

  events = input<CalendarEvent[]>([]);
  onSelectDate = output<CalendarMonthViewDay>();

  viewDate = new Date();
  view = signal<BookingView>(BookingView.Month);
  calendarView = computed(() => this.view() as unknown as CalendarView)

  readonly refresh = new Subject<void>();
  readonly locale = this.lang.locale;

  constructor() {
    effect(() => {
      this.lang.locale();
      this.refresh.next();
      this.cdr.markForCheck();
    });
  }

  ngOnDestroy(): void {
    this.refresh.complete();
  }

  setView(view: BookingView) {
    this.view.set(view)
  }

  closeOpenMonthViewDay() {

  }

  onClickDay(e: {
    day: CalendarMonthViewDay;
    sourceEvent: MouseEvent | KeyboardEvent;
  }){
    this.onSelectDate.emit(e.day);
  }
}
