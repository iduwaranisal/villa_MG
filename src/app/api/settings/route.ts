import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Setting } from '@/models/Setting';
import { DEFAULT_SETTINGS } from '@/redux/slices/settingsSlice';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const conn = await connectToDatabase();
    if (conn) {
      const setting = await Setting.findOne();
      if (setting) {
        return NextResponse.json({
          success: true,
          data: {
            hotelName: setting.hotelName,
            tagline: setting.tagline,
            phone: setting.phone,
            email: setting.email,
            address: setting.address,
            weatherTicker: setting.weatherTicker,
            adultRatePerNight: setting.adultRatePerNight,
            childRatePerNight: setting.childRatePerNight,
            currencySymbol: setting.currencySymbol,
            autoCycleSeconds: setting.autoCycleSeconds,
          },
        });
      }
    }
    return NextResponse.json({ success: true, data: DEFAULT_SETTINGS });
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ success: false, data: DEFAULT_SETTINGS }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database offline' }, { status: 503 });
    }
    const body = await req.json();
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create({ ...DEFAULT_SETTINGS, ...body });
    } else {
      Object.assign(setting, body);
      await setting.save();
    }
    return NextResponse.json({ success: true, data: setting });
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
