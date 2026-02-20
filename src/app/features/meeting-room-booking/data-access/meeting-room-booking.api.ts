import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

import { MEETING_ROOM_BOOKING, urify } from '@core/config/api.config';

export const meetingRoomBookingApi = {
  getBookings: (filters?: any) => {
    const http = inject(HttpClient);
    return http.get(urify(MEETING_ROOM_BOOKING), { params: filters });
  },
  getById: (id: number) => {
    const http = inject(HttpClient);
    return http.get(urify(MEETING_ROOM_BOOKING, id));
  },
};
