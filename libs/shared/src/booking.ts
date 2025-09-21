export interface Booking {
  id: string;
  tripId: string;
  type: 'FLIGHT' | 'HOTEL' | 'ACTIVITY';
  details: any;
}
