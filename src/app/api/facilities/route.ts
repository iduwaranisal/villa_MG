import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Facility } from '@/models/Facility';
import { DEFAULT_FACILITIES } from '@/redux/slices/facilitiesSlice';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const conn = await connectToDatabase();
    if (conn) {
      const facilities = await Facility.find().sort({ index: 1 });
      if (facilities && facilities.length > 0) {
        return NextResponse.json({
          success: true,
          count: facilities.length,
          data: facilities.map((f) => ({
            id: f.facilityId,
            index: f.index,
            title: f.title,
            tag: f.tag,
            desc: f.desc,
            details: f.details,
            image: f.image,
          })),
        });
      }
    }
    return NextResponse.json({ success: true, count: DEFAULT_FACILITIES.length, data: DEFAULT_FACILITIES });
  } catch (error) {
    console.error('Error fetching facilities:', error);
    return NextResponse.json({ success: false, data: DEFAULT_FACILITIES }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database offline' }, { status: 503 });
    }
    const body = await req.json();
    const facilityId = body.id || `f-${Date.now()}`;
    const newFacility = await Facility.create({
      facilityId,
      index: body.index || '01',
      title: body.title,
      tag: body.tag,
      desc: body.desc,
      details: body.details,
      image: body.image,
    });
    return NextResponse.json({ success: true, data: newFacility }, { status: 201 });
  } catch (error) {
    console.error('Error creating facility:', error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database offline' }, { status: 503 });
    }
    const body = await req.json();
    const facilityId = body.id;
    if (!facilityId) {
      return NextResponse.json({ success: false, message: 'Missing facility ID' }, { status: 400 });
    }
    const updated = await Facility.findOneAndUpdate(
      { facilityId },
      {
        index: body.index,
        title: body.title,
        tag: body.tag,
        desc: body.desc,
        details: body.details,
        image: body.image,
      },
      { new: true, upsert: true }
    );
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating facility:', error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database offline' }, { status: 503 });
    }
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, message: 'Missing facility ID' }, { status: 400 });
    }
    await Facility.findOneAndDelete({ facilityId: id });
    return NextResponse.json({ success: true, message: 'Facility deleted' });
  } catch (error) {
    console.error('Error deleting facility:', error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
