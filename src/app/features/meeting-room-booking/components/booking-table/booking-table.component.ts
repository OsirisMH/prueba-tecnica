import { ChangeDetectionStrategy, Component, computed, inject, input, output, TemplateRef } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';
import { BookingRecord, BookingStatus } from '@features/meeting-room-booking/data-access/meeting-room-booking.types';
import { CommonModule } from '@angular/common';
import { TranslocoModule } from '@jsverse/transloco';
import { BookingAdminFormComponent } from "../booking-admin-form/booking-admin-form.component";
import { Dialog } from '@angular/cdk/dialog';
import { ModalComponent } from '@shared/components/modal/modal.component';

type BookingMeta = {
  requester?: string;
  roomName?: string;
  departmentName?: string;
  status?: BookingStatus;
};

@Component({
  selector: 'app-booking-table',
  imports: [CommonModule, TranslocoModule, BookingAdminFormComponent],
  templateUrl: './booking-table.component.html',
  styleUrl: './booking-table.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingTableComponent {
  data = input.required<BookingRecord[]>()
  isLoading = input<boolean>(false)

  private dialog = inject(Dialog);

  formatRange(start?: any, end?: any): string {
    if (!start) return '';
    const s = this.hhmm(new Date(start));
    if (!end) return s;
    return `${s} - ${this.hhmm(new Date(end))}`;
  }

  private hhmm(d: Date): string {
    return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(d);
  }

  statusPill(status: BookingStatus) {
    switch (status) {
      case BookingStatus.Approved:
        return 'bg-green-50 text-green-700 ring-green-200';
      case BookingStatus.Pending:
        return 'bg-amber-50 text-amber-700 ring-amber-200';
      case BookingStatus.Rejected:
        return 'bg-red-50 text-red-700 ring-red-200';
      case BookingStatus.Cancelled:
        return 'bg-purple-50 text-purple-700 ring-purple-200';
      default:
        return 'bg-gray-100 text-gray-700 ring-gray-200';
    }
  }

  statusMap: Record<number, string> = {
    [BookingStatus.Approved]: 'Aprobado',
    [BookingStatus.Pending]: 'Pendiente',
    [BookingStatus.Cancelled]: 'Cancelado',
    [BookingStatus.Rejected]: 'Rechazado',
  }

  openModal(template: TemplateRef<any>, reference: string) {
    const ref = this.dialog.open(ModalComponent, {
      data: { template, reference }
    });

    ref.closed.subscribe((result) => {
      if (!result) return;
    });
  }
}
