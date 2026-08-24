import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Booking } from '@/models/Booking';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      roomId,
      roomName,
      guestName,
      guestEmail,
      guestPhone,
      checkIn,
      checkOut,
      checkInTime,
      checkOutTime,
      isSingleDay,
      adults,
      children,
      totalNights,
      totalPrice,
      specialRequests,
      status,
    } = body;

    if (!guestName || !guestEmail || !checkIn || !checkOut) {
      return NextResponse.json(
        { success: false, message: 'Missing required reservation fields' },
        { status: 400 }
      );
    }

    const conn = await connectToDatabase();
    if (conn) {
      const newBooking = await Booking.create({
        roomId: roomId || 'room-1',
        roomName: roomName || 'Sanctuary Suite',
        guestName,
        guestEmail,
        guestPhone: guestPhone || '',
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        checkInTime: checkInTime || '02:00 PM',
        checkOutTime: checkOutTime || '11:00 AM',
        isSingleDay: !!isSingleDay,
        adults: adults || 2,
        children: children || 0,
        totalNights: totalNights || 1,
        totalPrice: totalPrice || 480,
        specialRequests: specialRequests || '',
        status: status || 'confirmed',
      });

      return NextResponse.json({
        success: true,
        message: 'Reservation booked successfully in database',
        data: newBooking,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Reservation recorded successfully (Dev Sandbox)',
      data: {
        id: 'mock-booking-' + Date.now(),
        guestName,
        guestEmail,
        totalPrice,
        checkIn,
        checkOut,
        status: 'confirmed',
      },
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to create booking',
        error,
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const roomId = searchParams.get('roomId');

    const conn = await connectToDatabase();
    if (conn) {
      const query: Record<string, unknown> = {};
      if (roomId) {
        query.roomId = roomId;
      }
      const bookings = await Booking.find(query).sort({ createdAt: -1 });
      const formattedBookings = bookings.map((b) => ({
        id: b._id.toString(),
        roomId: b.roomId,
        roomName: b.roomName,
        guestName: b.guestName,
        guestEmail: b.guestEmail,
        guestPhone: b.guestPhone,
        checkIn: b.checkIn instanceof Date ? b.checkIn.toISOString().split('T')[0] : String(b.checkIn),
        checkOut: b.checkOut instanceof Date ? b.checkOut.toISOString().split('T')[0] : String(b.checkOut),
        checkInTime: b.checkInTime || '02:00 PM',
        checkOutTime: b.checkOutTime || '11:00 AM',
        isSingleDay: !!b.isSingleDay,
        adults: b.adults,
        children: b.children,
        totalNights: b.totalNights,
        totalPrice: b.totalPrice,
        specialRequests: b.specialRequests,
        status: b.status,
        createdAt: b.createdAt ? b.createdAt.toISOString() : new Date().toISOString(),
      }));

      return NextResponse.json({ success: true, count: formattedBookings.length, data: formattedBookings });
    }

    return NextResponse.json({ success: true, count: 0, data: [] });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database connection offline' }, { status: 503 });
    }
    const body = await req.json();
    const { id, status } = body;
    if (!id || !status) {
      return NextResponse.json({ success: false, message: 'Missing id or status' }, { status: 400 });
    }
    const updated = await Booking.findByIdAndUpdate(id, { status }, { new: true });
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database connection offline' }, { status: 503 });
    }
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, message: 'Missing booking ID' }, { status: 400 });
    }
    await Booking.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Booking deleted' });
  } catch (error) {
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}

