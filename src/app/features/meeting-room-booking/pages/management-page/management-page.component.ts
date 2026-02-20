import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-management-page',
  imports: [],
  template: `<p>management-page works!</p>`,
  styleUrl: './management-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManagementPageComponent { }
