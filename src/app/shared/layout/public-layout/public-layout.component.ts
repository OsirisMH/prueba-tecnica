import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from "./components/topbar/topbar.component";

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, TopbarComponent],
  template: `
    <div class="h-dvh flex flex-col">
      <app-topbar></app-topbar>

      <div class="flex-1 min-h-0 overflow-auto px-4 sm:px-6 lg:px-8 py-10">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublicLayoutComponent { }
