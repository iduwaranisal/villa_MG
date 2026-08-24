import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISetting extends Document {
  hotelName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  weatherTicker: string;
  adultRatePerNight: number;
  childRatePerNight: number;
  currencySymbol: string;
  autoCycleSeconds: number;
  createdAt: Date;
  updatedAt: Date;
}

const SettingSchema: Schema = new Schema(
  {
    hotelName: { type: String, default: 'GREENLAND' },
    tagline: { type: String, default: 'Jungle Sanctuary • Eco Luxury' },
    phone: { type: String, default: '+1 800 473 3652' },
    email: { type: String, default: 'concierge@greenland-sanctuary.com' },
    address: { type: String, default: 'Emerald Valley Reserve, Cloud Highlands' },
    weatherTicker: { type: String, default: 'Sanctuary Open • 24°C Highland Mist' },
    adultRatePerNight: { type: Number, default: 2500 },
    childRatePerNight: { type: Number, default: 1000 },
    currencySymbol: { type: String, default: 'Rs.' },
    autoCycleSeconds: { type: Number, default: 3 },
  },
  { timestamps: true }
);

export const Setting: Model<ISetting> =
  mongoose.models.Setting || mongoose.model<ISetting>('Setting', SettingSchema);
