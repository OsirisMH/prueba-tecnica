export type BookingRecord = {
  id: number;
  reference: string;
  roomId: number;
  departmentId: number;
  requester: string;
  title: string;
  description: string | null;
  startsAt: Date;
  endsAt: Date;
  cancellationReason: string | null;
  statusId: number;
};

export type CreationBookingRecord = {
  roomId: number;
  startsAt: Date;
  endsAt: Date;
  requester: string;
  title: string;
  departmentId: number
  description: string;
}

export type UpdateBookingRecord = {
  id: number;
  reference: string;
  roomId: number;
  departmentId: number;
  requester: string;
  title: string;
  description: string | null;
  startsAt: Date;
  endsAt: Date;
  cancellationReason: string | null;
  statusId: number;
}

export type BookingFilters = {
  roomId?: number;
  departmentId?: number;
  statusId?: number;
  search?: string;
  startsAt?: Date;
  endsAt?: Date;
};

export enum BookingStatus {
  Pending = 1,
  Approved = 2,
  Rejected = 3,
  Cancelled = 4
}
