import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { LanguageService } from '@core/services/language.service';
import { SessionService } from '@core/services/session.service';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslocoModule],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminLayoutComponent {
  private auth = inject(AuthService);
  private session = inject(SessionService);
  private router = inject(Router);
  private lang = inject(LanguageService);

  name = this.session.user()?.name;

  async logout() {
    await this.auth.logout();
    this.router.navigateByUrl('/auth/login');
  }

  changeLang(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const lang = selectElement.value as 'es' | 'en';

    this.lang.switchLanguage(lang);
  }
}
