import { CalendarDateFormatter, DateFormatterParams } from 'angular-calendar';
import { formatDate } from '@angular/common';
import { inject, Injectable } from '@angular/core';

import { LanguageService } from '@core/services/language.service';

@Injectable()
export class CustomDateFormatter extends CalendarDateFormatter {
  private lang = inject(LanguageService);

  getLocale(params: DateFormatterParams): string {
    return params.locale ?? this.lang.locale() ?? 'es';
  }

  override dayViewHour(params: DateFormatterParams): string {
    return formatDate(params.date, 'HH:mm', this.getLocale(params));
  }

  override weekViewHour(params: DateFormatterParams): string {
    return formatDate(params.date, 'HH:mm', this.getLocale(params));
  }

  override monthViewTitle(params: DateFormatterParams): string {
    // Ej: "febrero 2026" / "February 2026"
    return formatDate(params.date, 'MMMM y', this.getLocale(params));
  }

  override monthViewColumnHeader(params: DateFormatterParams): string {
    // Encabezado de columnas: "lun" / "Mon"
    return formatDate(params.date, 'EEE', this.getLocale(params));
  }

  override weekViewTitle(params: DateFormatterParams): string {
    // Título semana (puedes ajustar el patrón)
    return formatDate(params.date, 'MMMM y', this.getLocale(params));
  }

  override dayViewTitle(params: DateFormatterParams): string {
    return formatDate(params.date, 'fullDate', this.getLocale(params));
  }

  override weekViewColumnHeader(params: DateFormatterParams): string {
    return formatDate(params.date, 'EEE d', this.getLocale(params));
  }

  override weekViewColumnSubHeader(params: DateFormatterParams): string {
    return formatDate(params.date, 'd', this.getLocale(params));
  }
}
