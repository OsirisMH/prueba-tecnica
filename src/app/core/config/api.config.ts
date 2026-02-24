import { environment } from "@environments/environment.development";

export const API_BASE = environment.gatewayUrl;
export const API_VERSION = 1;
export const API_BOOKING_URL = '/api/bookings'
export const API_AUTH_URL = '/api/auth'

export const BOOKING = '/bookings';
export const ROOMS = '/rooms';
export const DEPARTMENTS = '/departments';
export const SEARCH = '/search';
export const AVAILABILITY = '/availability';
export const LOGIN = '/login';
export const LOGOUT = '/logout';
export const REFRESH = '/refresh';
export const REFERENCE = '/reference';
export const VALIDATE_ACCESS_TOKEN = '/validate-access-token';

export const urify = (
  ...segments: (string | number)[]
): string => {
  return [
    API_BASE,
    ...segments.map(s => String(s).replace(/^\/+/, ''))
  ].join('/');
};
