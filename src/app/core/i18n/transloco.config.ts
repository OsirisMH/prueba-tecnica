import { environment } from '@environments/environment.development';
import { provideTransloco } from '@jsverse/transloco';

import { TranslocoHttpLoader } from './transloco.loader';

export const provideI18n = () =>
  provideTransloco({
    config: {
      availableLangs: ['es', 'en'],
      defaultLang: 'es',
      reRenderOnLangChange: true,
      prodMode: environment.production,
    },
    loader: TranslocoHttpLoader,
  });
