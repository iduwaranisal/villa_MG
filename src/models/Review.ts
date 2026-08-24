import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReview extends Document {
  author: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  roomType?: string;
  verifiedStay: boolean;
}

const ReviewSchema: Schema = new Schema(
  {
    author: { type: String, required: true },
    location: { type: String, default: 'Global Traveler' },
    avatar: { type: String, default: '' },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    date: { type: String, required: true },
    title: { type: String, required: true },
    comment: { type: String, required: true },
    roomType: { type: String, default: 'Canopy Villa' },
    verifiedStay: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Review: Model<IReview> =
  mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);
