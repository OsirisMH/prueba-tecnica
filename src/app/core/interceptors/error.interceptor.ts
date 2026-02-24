import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notify = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      // 401 lo maneja refreshInterceptor
      if (error.status === 401) {
        return throwError(() => error);
      }

      // Errores de validación (mejor manejarlos en UI)
      if (error.status === 400) {
        return throwError(() => error);
      }

      // 403
      if (error.status === 403) {
        notify.tError('core.errors.accessDenied');
        return throwError(() => error);
      }

      // 500 o desconocido
      notify.tError('core.errors.unexpected')

      return throwError(() => error);
    })
  );
};
