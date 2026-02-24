import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { API_BOOKING_URL, DEPARTMENTS, ROOMS, urify } from '@core/config/api.config';

import { DepartmentOption, RoomOption } from './options.types';

@Injectable({
  providedIn: 'root'
})
export class OptionsService {
  private http = inject(HttpClient);

  getRooms() {
    const url = urify(API_BOOKING_URL, ROOMS);
    return firstValueFrom(this.http.get<RoomOption[]>(url));
  }

  getDepartments() {
    const url = urify(API_BOOKING_URL, DEPARTMENTS);
    return firstValueFrom(this.http.get<DepartmentOption[]>(url));
  }
}
