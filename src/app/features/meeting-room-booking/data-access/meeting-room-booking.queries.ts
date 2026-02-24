import { injectQuery } from '@tanstack/angular-query-experimental';
import { inject, Signal } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';

import { MeetingRoomBookingService } from './meeting-room-booking.service';
import { BookingFilters, BookingRecord } from './meeting-room-booking.types';

import { getRandomEventColor } from '../utils/booking-calendar-utils';
import { BOOKING, REFERENCE } from '@core/config/api.config';

export function useBookingsQuery(filters: Signal<BookingFilters>) {
  const service = inject(MeetingRoomBookingService);

  return injectQuery(() => ({
    queryKey: [BOOKING, filters()],
    queryFn: async () => {
      const data = await service.searchBookings(filters());

      return data.map<CalendarEvent>((b: BookingRecord) => ({
        id: b.reference,
        start: new Date(b.startsAt),
        end: new Date(b.endsAt),
        title: b.title,
        color: getRandomEventColor(),
        meta: {
          requester: 'hola',
          roomName: 'hola2',
          departmentName: 'hola3',
          status: 'pending',
          createdAt: b.startsAt,
        },
      }));
    },
    staleTime: 30_000,
  }));
}

export function useAdminBookingsQuery(filters: Signal<BookingFilters>) {
  const service = inject(MeetingRoomBookingService);

  return injectQuery(() => ({
    queryKey: [BOOKING, 'ADMIN', filters()],
    queryFn: async () => service.searchBookings(filters()),
    staleTime: 30_000,
  }));
}

export function useBookingByReference(reference: Signal<string>) {
  const service = inject(MeetingRoomBookingService);

  return injectQuery(() => ({
    queryKey: [BOOKING, REFERENCE, reference()],
    queryFn: async () => service.getByBookingReference(reference()),
    staleTime: 30_000,
  }));
}
