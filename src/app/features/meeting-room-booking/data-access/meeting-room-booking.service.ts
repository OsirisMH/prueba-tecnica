import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { firstValueFrom } from 'rxjs';

import { API_BOOKING_URL, AVAILABILITY, BOOKING, REFERENCE, ROOMS, SEARCH, urify } from '@core/config/api.config';

import { BookingFilters, BookingRecord, CreationBookingRecord, UpdateBookingRecord } from './meeting-room-booking.types';

@Injectable({
  providedIn: 'root'
})
export class MeetingRoomBookingService {
  private http = inject(HttpClient);

  searchBookings(filters: BookingFilters): Promise<BookingRecord[]> {
    const url = urify(API_BOOKING_URL, BOOKING, SEARCH);
    let params = new HttpParams();

    if (filters?.search) {
      params = params.set('search', filters.search);
    }

    if (filters?.roomId) {
      params = params.set('roomId', String(filters.roomId));
    }

    if (filters?.departmentId) {
      params = params.set('departmentId', String(filters.departmentId));
    }

    if (filters?.statusId) {
      params = params.set('statusId', String(filters.statusId));
    }

    if (filters?.startsAt) {
      params = params.set('startsAt', filters.startsAt.toISOString());
    }

    if (filters?.endsAt) {
      params = params.set('endsAt', filters.endsAt.toISOString());
    }

    return firstValueFrom(this.http.get<BookingRecord[]>(url, { params }));
  }

  getById(id: number) {
    return firstValueFrom(this.http.get(urify(API_BOOKING_URL, BOOKING, id)));
  }

  checkAvailability(roomId: number, startsAt: Date, endsAt: Date) {
    const url = urify(API_BOOKING_URL, ROOMS, AVAILABILITY);
    const params = new HttpParams({
      fromObject: {
        roomId,
        startsAt: startsAt.toISOString(),
        endsAt: endsAt.toISOString(),
      },
    });
    return firstValueFrom(this.http.get<{ isAvailable: boolean }>(url, { params }));
  }

  createBooking(body: CreationBookingRecord) {
    const url = urify(API_BOOKING_URL, BOOKING);
    return firstValueFrom(this.http.post<string>(url, body));
  }

  updateBooking(body: UpdateBookingRecord) {
    const url = urify(API_BOOKING_URL, BOOKING, body.reference);
    return firstValueFrom(this.http.patch<void>(url, body));
  }

  searchAdminBookings(filters: BookingFilters): Promise<BookingRecord[]> {
    const url = urify(API_BOOKING_URL, BOOKING);
    let params = new HttpParams();

    if (filters?.search) {
      params = params.set('search', filters.search);
    }

    if (filters?.roomId) {
      params = params.set('roomId', String(filters.roomId));
    }

    if (filters?.departmentId) {
      params = params.set('departmentId', String(filters.departmentId));
    }

    if (filters?.statusId) {
      params = params.set('statusId', String(filters.statusId));
    }

    if (filters?.startsAt) {
      params = params.set('startsAt', filters.startsAt.toISOString());
    }

    if (filters?.endsAt) {
      params = params.set('endsAt', filters.endsAt.toISOString());
    }

    return firstValueFrom(this.http.get<BookingRecord[]>(url, { params }));
  }

  getByBookingReference(reference: string): Promise<BookingRecord> {
    const url = urify(API_BOOKING_URL, BOOKING, REFERENCE, reference);
    return firstValueFrom(this.http.get<BookingRecord>(url));
  }
}
