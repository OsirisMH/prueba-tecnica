import { Injectable, computed, signal } from '@angular/core';

export type UserClaims = {
  sub: string;
  name: string;
  email?: string;
  roles: string[];
};

@Injectable({ providedIn: 'root' })
export class SessionService {
  private _user = signal<UserClaims | null>(null);

  user = this._user.asReadonly();
  isAuthenticated = computed(() => !!this._user());

  setUser(user: UserClaims | null) {
    this._user.set(user);
  }

  hasAnyRole(required: string[]) {
    const u = this._user();
    if (!u) return false;
    return required.some((r) => u.roles.includes(r));
  }
}
