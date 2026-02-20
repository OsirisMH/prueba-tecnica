import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes'),
  },
  {
    path: 'meeting-room-booking',
    loadChildren: () => import('./features/meeting-room-booking/meeting-room-booking.routes'),
  },
];
