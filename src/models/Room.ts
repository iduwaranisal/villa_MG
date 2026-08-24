import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IRoom extends Document {
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: 'suite' | 'villa' | 'treehouse' | 'pavilion';
  pricePerNight: number;
  capacity: {
    adults: number;
    children: number;
  };
  sizeSqFt: number;
  bedType: string;
  view: string;
  images: string[];
  coverImage: string;
  amenities: string[];
  featured: boolean;
  rating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const RoomSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    tagline: { type: String, default: '' },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['suite', 'villa', 'treehouse', 'pavilion'],
      default: 'villa',
    },
    pricePerNight: { type: Number, required: true },
    capacity: {
      adults: { type: Number, default: 2 },
      children: { type: Number, default: 1 },
    },
    sizeSqFt: { type: Number, required: true },
    bedType: { type: String, default: 'King Bed' },
    view: { type: String, default: 'Rainforest & River View' },
    images: [{ type: String }],
    coverImage: { type: String, required: true },
    amenities: [{ type: String }],
    featured: { type: Boolean, default: false },
    rating: { type: Number, default: 4.9 },
    reviewCount: { type: Number, default: 28 },
  },
  { timestamps: true }
);

export const Room: Model<IRoom> =
  mongoose.models.Room || mongoose.model<IRoom>('Room', RoomSchema);
