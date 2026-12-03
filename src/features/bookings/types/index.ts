// Integration model only. Availability, pricing and payment decisions belong to the backend.
export type Booking = { id: string; reference: string; packageId: string; departureDate: string; travellers: number; status: 'pending' | 'confirmed' | 'cancelled'; amount: number; currency: string };
