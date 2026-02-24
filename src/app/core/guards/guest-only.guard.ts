import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { TokenStorage } from '@core/services/token-storage.service';

export const guestOnlyGuard: CanActivateFn = () => {
  const router = inject(Router);
  const tokens = inject(TokenStorage);

  const access = tokens.getAccess();

  if (access) {
    router.navigateByUrl('/');
    return false;
  }

  return true;
};
