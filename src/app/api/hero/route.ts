import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { HeroSlide } from '@/models/HeroSlide';
import { DEFAULT_HERO_SLIDES } from '@/redux/slices/heroSlice';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const conn = await connectToDatabase();
    if (conn) {
      const slides = await HeroSlide.find().sort({ slideId: 1 });
      if (slides && slides.length > 0) {
        return NextResponse.json({
          success: true,
          count: slides.length,
          data: slides.map((s) => ({
            id: s.slideId,
            image: s.image,
            title: s.title,
            subtitle: s.subtitle,
            location: s.location,
            category: s.category,
            description: s.description,
          })),
        });
      }
    }
    return NextResponse.json({ success: true, count: DEFAULT_HERO_SLIDES.length, data: DEFAULT_HERO_SLIDES });
  } catch (error) {
    console.error('Error fetching hero slides:', error);
    return NextResponse.json({ success: false, data: DEFAULT_HERO_SLIDES }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, message: 'Database offline' }, { status: 503 });
    }
    const body = await req.json();
    const slideId = body.id || Date.now();
    const newSlide = await HeroSlide.create({
      slideId,
      image: body.image,
      title: body.title,
      subtitle: body.subtitle,
      location: body.location,
      category: body.category,
      description: body.description,
    });
    return NextResponse.json({ success: true, data: newSlide }, { status: 201 });
  } catch (error) {
    console.error('Error creating hero slide:', error);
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
    const slideId = body.id;
    if (!slideId) {
      return NextResponse.json({ success: false, message: 'Missing slide ID' }, { status: 400 });
    }
    const updated = await HeroSlide.findOneAndUpdate(
      { slideId },
      {
        image: body.image,
        title: body.title,
        subtitle: body.subtitle,
        location: body.location,
        category: body.category,
        description: body.description,
      },
      { new: true, upsert: true }
    );
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating hero slide:', error);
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
      return NextResponse.json({ success: false, message: 'Missing slide ID' }, { status: 400 });
    }
    await HeroSlide.findOneAndDelete({ slideId: Number(id) });
    return NextResponse.json({ success: true, message: 'Slide deleted' });
  } catch (error) {
    console.error('Error deleting hero slide:', error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
