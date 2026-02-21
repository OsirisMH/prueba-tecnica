import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import localeEs from '@angular/common/locales/es';

import { provideTanStackQuery } from '@tanstack/angular-query-experimental';

import { queryClient } from './core/config/tanstack.config';
import { routes } from './app.routes';
import { authInterceptor } from '@core/interceptors/auth.interceptor';
import { errorInterceptor } from '@core/interceptors/error.interceptor';
import { provideI18n } from '@core/i18n/transloco.config';
import { registerLocaleData } from '@angular/common';

registerLocaleData(localeEs);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([
      authInterceptor,
      // refreshInterceptor,
      errorInterceptor,
    ])),
    provideTanStackQuery(queryClient),
    provideI18n(),
  ]
};
