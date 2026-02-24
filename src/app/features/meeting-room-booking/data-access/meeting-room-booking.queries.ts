import { injectQuery } from '@tanstack/angular-query-experimental';
import { inject } from '@angular/core';

import { MeetingRoomBookingService } from './meeting-room-booking.service';
import { CalendarEvent } from 'angular-calendar';
import { getRandomEventColor } from '../utils/booking-calendar-utils';
import { BookingRecord } from './meeting-room-booking.types';

export function useBookingsQuery(filters: { start: Date; end: Date }) {
  const service = inject(MeetingRoomBookingService);

  const startISO = filters.start.toISOString();
  const endISO = filters.end.toISOString();

  return injectQuery(() => ({
    queryKey: ['bookings', startISO, endISO],
    queryFn: async () => {
      const data = await service.getBookings(filters);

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
    enabled: !!filters.start && !!filters.end, // ✅ evita correr con undefined
    staleTime: 30_000, // opcional: evita refetch spam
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
