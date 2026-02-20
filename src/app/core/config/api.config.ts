import { environment } from "@environments/environment.development";

export const API_BASE = environment.gatewayUrl;
export const API_VERSION = 1;

export const MEETING_ROOM_BOOKING = '/meeting-room-booking';

export const urify = (
  ...segments: (string | number)[]
): string => {
  return [
    API_BASE,
    `v${API_VERSION}`,
    ...segments.map(s => String(s).replace(/^\/+/, ''))
  ].join('/');
};
