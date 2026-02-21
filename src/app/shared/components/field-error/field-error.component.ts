import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-field-error',
  standalone: true,
  imports: [CommonModule, TranslocoModule],
  template: `
    @if (shouldShow && errors) {
      <ul class="ms-2 mt-1 space-y-1">
        @for (k of (showAll() ? keys(errors) : keys(errors).slice(0, 1)); track k) {
          <li class="text-xs text-red-500">
            {{ i18nKey(k) | transloco: paramsOf(errors[k]) }}
          </li>
        }
      </ul>
    }
  `,
})
export class FieldErrorComponent {
  control = input<AbstractControl | null>(null);

  /** Ej: "booking" => booking.validation.required */
  scope = input<string>('core');

  /** true cuando intentas enviar el form (para mostrar aunque no hayan tocado) */
  submitted = input<boolean>(false);

  /** muestra todos o solo el primero */
  showAll = input<boolean>(false);

  /** prioridad opcional (si no viene, imprime en el orden del objeto) */
  priority = input<string[]>([
    'required',
    'email',
    'minlength',
    'maxlength',
    'pattern',
    'min',
    'max',
  ]);

  get errors(): ValidationErrors | null {
    return this.control()?.errors ?? null;
  }

  get shouldShow(): boolean {
    const c = this.control();
    if (!c) return false;
    return (c.touched || c.dirty || this.submitted()) && !!c.errors;
  }

  keys(errors: ValidationErrors): string[] {
    const keys = Object.keys(errors);
    const prio = this.priority();

    const inPriority = prio.filter((k) => keys.includes(k));
    const rest = keys.filter((k) => !prio.includes(k));

    return [...inPriority, ...rest];
  }

  i18nKey(errorKey: string): string {
    return `${this.scope()}.validation.${errorKey}`;
  }

  paramsOf(raw: unknown): Record<string, any> {
    // Si el validator regresa true/string/number, no hay params
    if (!raw || typeof raw !== 'object') return {};
    return raw as Record<string, any>;
  }
}
