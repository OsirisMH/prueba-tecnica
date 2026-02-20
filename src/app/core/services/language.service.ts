import { inject, Injectable, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private translocoService = inject(TranslocoService);
  locale = signal<'es' | 'en'>('es');

  switchLanguage(language: 'es' | 'en') {
    this.locale.set(language);
    this.translocoService.setActiveLang(language);
  }
}
