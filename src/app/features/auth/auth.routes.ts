import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layout/auth-layout.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { guestOnlyGuard } from '@core/guards/guest-only.guard';

const authRoutes: Routes = [
{
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        component: LoginPageComponent,
        canActivate: [guestOnlyGuard],
      },
      {
        path: '**',
        redirectTo: 'login',
      }
    ]
  }
];

export default authRoutes;
