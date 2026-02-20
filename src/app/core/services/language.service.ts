import { inject, Injectable } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private translocoService = inject(TranslocoService);

  switchLanguage(language: 'es' | 'en') {
    this.translocoService.setActiveLang(language);
  }
}
