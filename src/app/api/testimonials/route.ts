import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Review } from '@/models/Review';
import { MOCK_TESTIMONIALS } from '@/data/mockData';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const conn = await connectToDatabase();
    if (conn) {
      const reviews = await Review.find().sort({ createdAt: -1 });
      if (reviews && reviews.length > 0) {
        return NextResponse.json({
          success: true,
          count: reviews.length,
          data: reviews.map((r) => ({
            id: r._id.toString(),
            name: r.author,
            country: r.location,
            avatar: r.avatar,
            rating: r.rating,
            quote: r.comment,
            date: r.date,
            stayType: r.roomType || r.title,
          })),
        });
      }
    }
    return NextResponse.json({ success: true, count: MOCK_TESTIMONIALS.length, data: MOCK_TESTIMONIALS });
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json({ success: false, data: MOCK_TESTIMONIALS }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database offline' }, { status: 503 });
    }
    const body = await req.json();
    const newReview = await Review.create({
      author: body.name || body.author,
      location: body.country || body.location || 'Global Traveler',
      avatar: body.avatar || '',
      rating: body.rating || 5,
      date: body.date || 'Recent Stay',
      title: body.stayType || body.title || 'Verified Guest Experience',
      comment: body.quote || body.comment,
      roomType: body.stayType || body.roomType || 'Canopy Villa',
      verifiedStay: true,
    });
    return NextResponse.json({ success: true, data: newReview }, { status: 201 });
  } catch (error) {
    console.error('Error creating testimonial:', error);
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
    const id = body.id || body._id;
    if (!id) {
      return NextResponse.json({ success: false, message: 'Missing review ID' }, { status: 400 });
    }
    const updated = await Review.findByIdAndUpdate(
      id,
      {
        author: body.name || body.author,
        location: body.country || body.location,
        avatar: body.avatar,
        rating: body.rating,
        date: body.date,
        title: body.stayType || body.title,
        comment: body.quote || body.comment,
        roomType: body.stayType || body.roomType,
      },
      { new: true }
    );
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating testimonial:', error);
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
      return NextResponse.json({ success: false, message: 'Missing review ID' }, { status: 400 });
    }
    await Review.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Review deleted' });
  } catch (error) {
    console.error('Error deleting testimonial:', error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
