import { CommonModule, registerLocaleData } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, inject, OnDestroy } from '@angular/core';
import localeEs from '@angular/common/locales/es';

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
} from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

import { CustomDateFormatter } from '@features/meeting-room-booking/utils/CustomDateFormatter';
import { TranslocoModule } from '@jsverse/transloco';
import { LanguageService } from '@core/services/language.service';
import { Subject } from 'rxjs';

registerLocaleData(localeEs);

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

  viewDate = new Date();
  view: CalendarView = CalendarView.Month;
  events: CalendarEvent[] = [];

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
}
