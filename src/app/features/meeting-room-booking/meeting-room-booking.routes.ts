import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { roleGuard } from '@core/guards/roles.guard';
import { AdminLayoutComponent } from '@shared/layout/admin-layout/admin-layout.component';
import { PublicLayoutComponent } from '@shared/layout/public-layout/public-layout.component';

const meetingRoomBookingRoutes: Routes = [
  {
    path: 'management',
    component: AdminLayoutComponent,
    data: { roles: ['ADMINISTRADOR'] },
    canActivate: [authGuard, roleGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/management-page/management-page.component')
            .then(m => m.ManagementPageComponent),
      }
    ],
  },
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/calendar-page/calendar-page.component')
            .then(m => m.CalendarPageComponent),
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./pages/booking-detail-page/booking-detail-page.component')
            .then(m => m.BookingDetailPageComponent),
      },
    ]
  },
];

export default meetingRoomBookingRoutes;
