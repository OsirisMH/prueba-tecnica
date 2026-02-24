import { HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TranslationKey } from '@core/i18n/types';
import { TranslocoService } from '@jsverse/transloco';
import { toast } from 'ngx-sonner';

export type NotifyOptions = {
  description?: string;
  duration?: number;
};

// Para i18n: params para interpolación
export type I18nParams = Record<string, any>;

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private transloco = inject(TranslocoService);

  setToTop() {
    const overlay = document.getElementById('overlay-toast')
    overlay?.showPopover()
  }

  // ---------- Mensajes directos (como los tienes) ----------
  success(message: string, opts: NotifyOptions = {}) {
    this.setToTop();
    return toast.success(message, {
      description: opts.description,
      duration: opts.duration ?? 4000,
    });
  }

  info(message: string, opts: NotifyOptions = {}) {
    this.setToTop();
    return toast.info(message, {
      description: opts.description,
      duration: opts.duration ?? 4000,
    });
  }

  warning(message: string, opts: NotifyOptions = {}) {
    this.setToTop();
    return toast.warning(message, {
      description: opts.description,
      duration: opts.duration ?? 5000,
    });
  }

  error(message: string, opts: NotifyOptions = {}) {
    this.setToTop();
    return toast.error(message, {
      description: opts.description,
      duration: opts.duration ?? 6000,
    });
  }

  loading(message: string, opts: NotifyOptions = {}) {
    this.setToTop();
    return toast.loading(message, {
      description: opts.description,
      duration: opts.duration ?? Number.POSITIVE_INFINITY,
    });
  }

  dismiss(id?: string | number) {
    this.setToTop();
    return toast.dismiss(id as any);
  }

  // ---------- i18n (keys) ----------
  tSuccess(key: TranslationKey, params?: I18nParams, opts: NotifyOptions = {}) {
    return this.success(this.transloco.translate(key, params), opts);
  }

  tInfo(key: TranslationKey, params?: I18nParams, opts: NotifyOptions = {}) {
    return this.info(this.transloco.translate(key, params), opts);
  }

  tWarning(key: TranslationKey, params?: I18nParams, opts: NotifyOptions = {}) {
    return this.warning(this.transloco.translate(key, params), opts);
  }

  tError(key: TranslationKey, params?: I18nParams, opts: NotifyOptions = {}) {
    return this.error(this.transloco.translate(key, params), opts);
  }

  tLoading(key: TranslationKey, params?: I18nParams, opts: NotifyOptions = {}) {
    return this.loading(this.transloco.translate(key, params), opts);
  }

  // ---------- Helper para errores HTTP ----------
  apiError(error: unknown, fallbackKeyOrMessage = 'core.errors.unexpected') {
    // Si le pasas una key i18n existente, traduce; si no, lo usa como texto.
    const fallback =
      this.transloco.translate(fallbackKeyOrMessage) !== fallbackKeyOrMessage
        ? this.transloco.translate(fallbackKeyOrMessage)
        : fallbackKeyOrMessage;

    const { title, description } = this.parseApiError(error, fallback);
    return this.error(title, { description });
  }

  private parseApiError(
    error: unknown,
    fallbackMessage: string
  ): { title: string; description?: string } {
    if (error instanceof HttpErrorResponse) {
      const body: any = error.error;

      const title =
        body?.message ||
        body?.title ||
        (error.status ? `Request failed (${error.status})` : fallbackMessage);

      const description =
        body?.detail ||
        body?.description ||
        (typeof body === 'string' ? body : undefined);

      const validation = Array.isArray(body?.errors)
        ? body.errors.join('\n')
        : undefined;

      return { title, description: validation ?? description };
    }

    if (error && typeof error === 'object' && 'message' in (error as any)) {
      return { title: String((error as any).message) };
    }

    return { title: fallbackMessage };
  }
}
