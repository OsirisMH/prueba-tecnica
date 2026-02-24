import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { NotificationService } from '@core/services/notification.service';
import { SessionService } from '@core/services/session.service';

export const roleGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const session = inject(SessionService);
  const toast = inject(NotificationService);

  const requiredRoles = route.data?.['roles'] as string[] | undefined;

  if (!requiredRoles?.length) return true;

  const user = session.user();

  if (!user) {
    router.navigateByUrl('/auth/login');
    return false;
  }

  const hasAccess = requiredRoles.some(role =>
    user.roles.includes(role)
  );

  if (!hasAccess) {
    toast.tError('core.errors.accessDenied');
    router.navigateByUrl('/');
    return false;
  }

  return true;
};
