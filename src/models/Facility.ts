import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFacility extends Document {
  facilityId: string;
  index: string;
  title: string;
  tag: string;
  desc: string;
  details: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

const FacilitySchema: Schema = new Schema(
  {
    facilityId: { type: String, required: true },
    index: { type: String, required: true },
    title: { type: String, required: true },
    tag: { type: String, required: true },
    desc: { type: String, required: true },
    details: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

export const Facility: Model<IFacility> =
  mongoose.models.Facility || mongoose.model<IFacility>('Facility', FacilitySchema);
