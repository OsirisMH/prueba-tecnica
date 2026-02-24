export type BookingRecord = {
  id: number;
  reference: string;
  roomId: number;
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
