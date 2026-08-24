import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IHeroSlide extends Document {
  slideId: number;
  image: string;
  title: string;
  subtitle: string;
  location: string;
  category: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const HeroSlideSchema: Schema = new Schema(
  {
    slideId: { type: Number, required: true },
    image: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    location: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const HeroSlide: Model<IHeroSlide> =
  mongoose.models.HeroSlide || mongoose.model<IHeroSlide>('HeroSlide', HeroSlideSchema);
