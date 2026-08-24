import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBooking extends Document {
  room?: mongoose.Types.ObjectId;
  roomId?: string;
  roomName?: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: Date;
  checkOut: Date;
  checkInTime?: string;
  checkOutTime?: string;
  isSingleDay?: boolean;
  adults: number;
  children: number;
  totalNights: number;
  totalPrice: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    room: { type: Schema.Types.ObjectId, ref: 'Room', required: false },
    roomId: { type: String },
    roomName: { type: String },
    guestName: { type: String, required: true },
    guestEmail: { type: String, required: true },
    guestPhone: { type: String, required: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    checkInTime: { type: String, default: '02:00 PM' },
    checkOutTime: { type: String, default: '11:00 AM' },
    isSingleDay: { type: Boolean, default: false },
    adults: { type: Number, default: 2 },
    children: { type: Number, default: 0 },
    totalNights: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    specialRequests: { type: String },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'confirmed',
    },
  },
  { timestamps: true }
);

export const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

