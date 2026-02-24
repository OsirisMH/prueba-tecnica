import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { firstValueFrom } from 'rxjs';

import { API_BOOKING_URL, AVAILABILITY, BOOKING, SUMMARY, urify } from '@core/config/api.config';

import { BookingRecord, CreationBookingRecord } from './meeting-room-booking.types';

type BookingFilters = { start: Date; end: Date };

@Injectable({
  providedIn: 'root'
})
export class MeetingRoomBookingService {
  private http = inject(HttpClient);

  getBookings(filters: BookingFilters): Promise<BookingRecord[]> {
    const url = urify(API_BOOKING_URL, BOOKING, SUMMARY);

    const params = new HttpParams({
      fromObject: {
        start: filters.start.toISOString(),
        end: filters.end.toISOString(),
      },
    });

    return firstValueFrom(this.http.get<BookingRecord[]>(url, { params }));
  }

  getById(id: number) {
    return firstValueFrom(this.http.get(urify(API_BOOKING_URL, BOOKING, id)));
  }

  checkAvailability(roomId: number, startsAt: Date, endsAt: Date) {
    const url = urify(API_BOOKING_URL, BOOKING, AVAILABILITY);
    const params = new HttpParams({
      fromObject: {
        roomId,
        startsAt: startsAt.toISOString(),
        endsAt: endsAt.toISOString(),
      },
    });
    return firstValueFrom(this.http.get(url, { params }));
  }

  createBooking(body: CreationBookingRecord) {
    const url = urify(API_BOOKING_URL, BOOKING);
    return firstValueFrom(this.http.post<string>(url, body));
  }
}
