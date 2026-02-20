import { injectQuery } from '@tanstack/angular-query-experimental';
import { meetingRoomBookingApi } from './meeting-room-booking.api';

export function useBookingsQuery(filters?: any) {
  return injectQuery(() => ({
    queryKey: ['bookings', filters],
    queryFn: () => meetingRoomBookingApi.getBookings(filters),
  }));
}

export function useBookingByIdQuery(id: number) {
  return injectQuery(() => ({
    queryKey: ['booking', id],
    queryFn: () => meetingRoomBookingApi.getById(id),
    enabled: !!id,
  }));
}
