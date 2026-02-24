import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { TokenStorage } from '@core/services/token-storage.service';
import { SessionService } from '@core/services/session.service';
import { decodeJwt } from '@core/utils/decode-jwt';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const tokens = inject(TokenStorage);
  const session = inject(SessionService);

  const access = tokens.getAccess();
  if (!access) {
    router.navigateByUrl('/auth/login');
    return false;
  }

  if (session.user()) return true;

  const payload = decodeJwt<any>(access);
  if (!payload) {
    tokens.clear();
    router.navigateByUrl('/auth/login');
    return false;
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.exp && payload.exp <= nowSec) {
    tokens.clear();
    router.navigateByUrl('/auth/login');
    return false;
  }

  const roles = Array.isArray(payload.roles)
    ? payload.roles
    : payload.role
      ? [payload.role]
      : [];

  session.setUser({
    name: payload.name,
    sub: payload.sub,
    email: payload.email,
    roles,
  });

  return true;
};
