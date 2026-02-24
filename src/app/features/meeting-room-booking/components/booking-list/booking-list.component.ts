import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';

type BookingStatus = 'pending' | 'approved' | 'rejected' | 'conflict';

type BookingMeta = {
  requester?: string;
  roomName?: string;
  departmentName?: string;
  status?: BookingStatus;
};

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './booking-list.component.html',
  host: {
    class: 'max-h-full'
  }
})
export class BookingListComponent {
  title = input<string>('Últimas reservas');
  subtitle = input<string>('Eventos agendados recientemente');

  events = input<CalendarEvent[]>([]);
  limit = input<number>(100);

  select = output<CalendarEvent>();
  viewAll = output<void>();

  visible = computed(() => {
    const list = [...(this.events() ?? [])];

    // Ordena por start desc (más recientes primero)
    list.sort((a, b) => {
      const ax = a.start?.getTime?.() ?? 0;
      const bx = b.start?.getTime?.() ?? 0;
      return bx - ax;
    });

    return list.slice(0, this.limit());
  });

  metaOf(e: CalendarEvent): BookingMeta | undefined {
    return e.meta as BookingMeta | undefined;
  }

  trackById(e: CalendarEvent): string {
    // Si tus eventos tienen id real, úsalo
    const anyE = e as any;
    return String(anyE.id ?? `${e.title}-${e.start?.toISOString?.() ?? ''}`);
  }

  formatRange(start?: Date, end?: Date): string {
    if (!start) return '';
    const s = this.hhmm(start);
    if (!end) return s;
    return `${s} - ${this.hhmm(end)}`;
  }

  private hhmm(d: Date): string {
    return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(d);
  }

  statusPill(status: BookingStatus) {
    switch (status) {
      case 'approved':
        return 'bg-green-50 text-green-700 ring-green-200';
      case 'pending':
        return 'bg-amber-50 text-amber-700 ring-amber-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 ring-red-200';
      case 'conflict':
        return 'bg-purple-50 text-purple-700 ring-purple-200';
      default:
        return 'bg-gray-100 text-gray-700 ring-gray-200';
    }
  }
}
