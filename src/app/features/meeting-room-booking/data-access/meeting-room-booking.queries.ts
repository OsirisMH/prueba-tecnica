import { injectQuery } from '@tanstack/angular-query-experimental';
import { inject, Signal } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';

import { MeetingRoomBookingService } from './meeting-room-booking.service';
import { BookingFilters, BookingRecord } from './meeting-room-booking.types';

import { getRandomEventColor } from '../utils/booking-calendar-utils';

export function useBookingsQuery(filters: Signal<BookingFilters>) {
  const service = inject(MeetingRoomBookingService);

  return injectQuery(() => ({
    queryKey: ['bookings', filters()],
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

export function useBookingByIdQuery(id: number) {
  const service = inject(MeetingRoomBookingService);
  return injectQuery(() => ({
    queryKey: ['booking', id],
    queryFn: () => service.getById(id),
    enabled: !!id,
  }));
}
