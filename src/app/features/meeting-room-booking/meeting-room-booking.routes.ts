import { Routes } from '@angular/router';

const meetingRoomBookingRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/calendar-page/calendar-page.component').then(m => m.CalendarPageComponent),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/booking-detail-page/booking-detail-page.component').then(m => m.BookingDetailPageComponent),
  },
  // /bookings/management (solo admin)
  {
    path: 'management',
    // canActivate: [roleGuard],
    data: { roles: ['ADMIN'] },
    loadComponent: () => import('./pages/management-page/management-page.component').then(m => m.ManagementPageComponent),
  },
];

export default meetingRoomBookingRoutes;
