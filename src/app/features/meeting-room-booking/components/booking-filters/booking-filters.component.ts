import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-booking-filters',
  imports: [],
  templateUrl: './booking-filters.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingFiltersComponent {
  statusTab = signal<'all' | 'pending' | 'approved' | 'rejected'>('all');

  setStatusTab(v: 'all' | 'pending' | 'approved' | 'rejected') {
    this.statusTab.set(v);
    // aquí puedes disparar tu refetch / actualizar filters signal
  }
}
