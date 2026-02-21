import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

import { MEETING_ROOM_BOOKING, urify } from '@core/config/api.config';
import { firstValueFrom } from 'rxjs';

export const meetingRoomBookingApi = {
  getBookings: (filters?: any): any[] => {
    const http = inject(HttpClient);
    // return firstValueFrom(http.get(urify(MEETING_ROOM_BOOKING), { params: filters }));
    return [];
  },
  getById: (id: number) => {
    const http = inject(HttpClient);
    return http.get(urify(MEETING_ROOM_BOOKING, id));
  },
};
