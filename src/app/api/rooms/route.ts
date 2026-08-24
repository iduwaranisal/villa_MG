import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Room } from '@/models/Room';
import { MOCK_ROOMS } from '@/data/mockData';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const guests = searchParams.get('guests');

    const conn = await connectToDatabase();
    if (conn) {
      const query: Record<string, unknown> = {};
      if (category && category !== 'all') {
        query.category = category;
      }
      if (guests) {
        query['capacity.adults'] = { $gte: Number(guests) };
      }

      const rooms = await Room.find(query).sort({ pricePerNight: 1 });
      if (rooms && rooms.length > 0) {
        const formattedRooms = rooms.map((r) => ({
          id: r._id.toString(),
          name: r.name,
          slug: r.slug,
          tagline: r.tagline,
          description: r.description,
          category: r.category,
          pricePerNight: r.pricePerNight,
          capacity: r.capacity,
          sizeSqFt: r.sizeSqFt,
          bedType: r.bedType,
          view: r.view,
          coverImage: r.coverImage,
          images: r.images && r.images.length > 0 ? r.images : [r.coverImage],
          amenities: r.amenities,
          featured: r.featured,
          rating: r.rating,
          reviewCount: r.reviewCount,
        }));
        return NextResponse.json({ success: true, count: formattedRooms.length, data: formattedRooms });
      }
    }

    let filtered = [...MOCK_ROOMS];
    if (category && category !== 'all') {
      filtered = filtered.filter((r) => r.category === category);
    }
    if (guests) {
      filtered = filtered.filter((r) => r.capacity.adults >= Number(guests));
    }

    return NextResponse.json({ success: true, count: filtered.length, data: filtered });
  } catch (error) {
    console.error('Error fetching rooms:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch rooms', data: MOCK_ROOMS },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json(
        { success: false, message: 'Database connection unavailable' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const newRoom = await Room.create(body);

    return NextResponse.json(
      { success: true, message: 'Room created successfully', data: newRoom },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating room:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create room', error },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json(
        { success: false, message: 'Database connection unavailable' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const { id, _id, ...updateData } = body;
    const targetId = _id || id;

    if (!targetId) {
      return NextResponse.json({ success: false, message: 'Missing room ID' }, { status: 400 });
    }

    const updated = await Room.findByIdAndUpdate(targetId, updateData, { new: true });
    return NextResponse.json({ success: true, message: 'Room updated successfully', data: updated });
  } catch (error) {
    console.error('Error updating room:', error);
    return NextResponse.json({ success: false, message: 'Failed to update room', error }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json(
        { success: false, message: 'Database connection unavailable' },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, message: 'Missing room ID' }, { status: 400 });
    }

    await Room.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Room deleted successfully' });
  } catch (error) {
    console.error('Error deleting room:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete room', error }, { status: 500 });
  }
}

