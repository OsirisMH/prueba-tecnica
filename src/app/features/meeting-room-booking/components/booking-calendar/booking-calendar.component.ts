import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect, inject, input, OnDestroy, output } from '@angular/core';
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

  readonly CalendarView = CalendarView;

  events = input<CalendarEvent[]>([]);
  onSelectDate = output<CalendarMonthViewDay>();

  viewDate = new Date();
  view: CalendarView = CalendarView.Month;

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

  setView(view: CalendarView) {
    this.view = view;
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
