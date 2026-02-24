import { environment } from "@environments/environment.development";

export const API_BASE = environment.gatewayUrl;
export const API_VERSION = 1;
export const API_BOOKING_URL = '/api/bookings'
export const API_AUTH_URL = '/api/auth'

export const BOOKING = '/bookings';
export const ROOMS = '/rooms/';
export const DEPARTMENTS = '/departments';
export const SUMMARY = '/summary/';
export const AVAILABILITY = '/availability';

export const urify = (
  ...segments: (string | number)[]
): string => {
  return [
    API_BASE,
    ...segments.map(s => String(s).replace(/^\/+/, ''))
  ].join('/');
};
