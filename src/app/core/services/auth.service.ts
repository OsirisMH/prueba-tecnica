import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API_AUTH_URL, LOGIN, LOGOUT, VALIDATE_ACCESS_TOKEN, REFRESH, urify } from '@core/config/api.config';
import { TokenStorage } from './token-storage.service';
import { SessionService } from './session.service';

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  expiresIn?: number; // opcional
  tokenType?: 'Bearer';
};

export type ValidateResponse = {
  valid: boolean;
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private tokens = inject(TokenStorage);
  private session = inject(SessionService);

  async login(email: string, password: string): Promise<LoginResponse> {
    const res = await firstValueFrom(
      this.http.post<LoginResponse>(urify(API_AUTH_URL, LOGIN), { email, password })
    );

    this.tokens.set(res.accessToken, res.refreshToken);
    return res;
  }

  async logout(): Promise<void> {
    const refreshToken = this.tokens.getRefresh();
    const employeeId = Number(this.session.user()?.sub)

    if (refreshToken) {
      await firstValueFrom(
        this.http.post<void>(urify(API_AUTH_URL, LOGOUT), { employeeId, refreshToken })
      );
    }

    this.tokens.clear();
    this.session.setUser(null)
  }

  async validateAccessToken(): Promise<boolean> {
    const res = await firstValueFrom(
      this.http.get<ValidateResponse>(urify(API_AUTH_URL, VALIDATE_ACCESS_TOKEN))
    );
    return !!res.valid;
  }

  async refresh(): Promise<LoginResponse> {
    const refreshToken = this.tokens.getRefresh();
    if (!refreshToken) throw new Error('NO_REFRESH_TOKEN');

    const res = await firstValueFrom(
      this.http.post<LoginResponse>(urify(API_AUTH_URL, REFRESH), { refreshToken })
    );

    this.tokens.set(res.accessToken, res.refreshToken);
    return res;
  }
}
