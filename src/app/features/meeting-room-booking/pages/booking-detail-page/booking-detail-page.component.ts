import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-booking-detail-page',
  imports: [],
  template: `<p>booking-detail-page works!</p>`,
  styleUrl: './booking-detail-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingDetailPageComponent { }
