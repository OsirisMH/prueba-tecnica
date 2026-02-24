import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TranslocoModule } from '@jsverse/transloco';

import { getAbbreviation } from '@shared/helpers/functions';

type ModalData = {
  title: string;
  template: any; // TemplateRef<any>
  context?: any;
  confirmText?: string;
  cancelText?: string;
};

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [TranslocoModule, NgTemplateOutlet],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  readonly dialogRef = inject(DialogRef);
  readonly data = inject<ModalData>(DIALOG_DATA);

  readonly entered = signal(false);
  readonly abbr = computed(() => getAbbreviation(this.data?.title ?? ''));
  isClosing = signal(false);

  constructor() {
    queueMicrotask(() => this.entered.set(true));
  }

  close(data: any = null) {
    this.isClosing.set(true);
    setTimeout(() => {
      this.dialogRef.close(data);
    }, 250)
  }

  closeWith(result: any) {
    this.close(result);
  }

  get tplContext() {
    return {
      ...(this.data.context ?? {}),
      data: this.data,
      close: (value: any) => this.closeWith(value),
    };
  }
}
