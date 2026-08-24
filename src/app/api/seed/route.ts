import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Room } from '@/models/Room';
import { Review } from '@/models/Review';
import { HeroSlide } from '@/models/HeroSlide';
import { Facility } from '@/models/Facility';
import { Setting } from '@/models/Setting';
import { Booking } from '@/models/Booking';
import { MOCK_ROOMS, MOCK_TESTIMONIALS } from '@/data/mockData';
import { DEFAULT_HERO_SLIDES } from '@/redux/slices/heroSlice';
import { DEFAULT_FACILITIES } from '@/redux/slices/facilitiesSlice';
import { DEFAULT_SETTINGS } from '@/redux/slices/settingsSlice';
import { INITIAL_BOOKINGS } from '@/redux/slices/bookingsSlice';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json(
        { success: false, message: 'Database connection offline' },
        { status: 503 }
      );
    }

    // Clear existing
    await Room.deleteMany({});
    await Review.deleteMany({});
    await HeroSlide.deleteMany({});
    await Facility.deleteMany({});
    await Setting.deleteMany({});
    await Booking.deleteMany({});

    // Insert rooms
    const seededRooms = await Room.insertMany(
      MOCK_ROOMS.map((r) => ({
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
        images: r.images,
        amenities: r.amenities,
        featured: r.featured,
        rating: r.rating,
        reviewCount: r.reviewCount,
      }))
    );

    // Insert reviews
    const seededReviews = await Review.insertMany(
      MOCK_TESTIMONIALS.map((t) => ({
        author: t.name,
        location: t.country,
        avatar: t.avatar,
        rating: t.rating,
        date: t.date,
        title: t.stayType,
        comment: t.quote,
        roomType: t.stayType,
        verifiedStay: true,
      }))
    );

    // Insert hero slides
    const seededHero = await HeroSlide.insertMany(
      DEFAULT_HERO_SLIDES.map((s) => ({
        slideId: s.id,
        image: s.image,
        title: s.title,
        subtitle: s.subtitle,
        location: s.location,
        category: s.category,
        description: s.description,
      }))
    );

    // Insert facilities
    const seededFacilities = await Facility.insertMany(
      DEFAULT_FACILITIES.map((f) => ({
        facilityId: f.id,
        index: f.index,
        title: f.title,
        tag: f.tag,
        desc: f.desc,
        details: f.details,
        image: f.image,
      }))
    );

    // Insert settings
    const seededSettings = await Setting.create(DEFAULT_SETTINGS);

    // Insert initial bookings
    const seededBookings = await Booking.insertMany(
      INITIAL_BOOKINGS.map((b) => ({
        roomId: b.roomId,
        roomName: b.roomName,
        guestName: b.guestName,
        guestEmail: b.guestEmail,
        guestPhone: b.guestPhone,
        checkIn: new Date(b.checkIn),
        checkOut: new Date(b.checkOut),
        checkInTime: b.checkInTime,
        checkOutTime: b.checkOutTime,
        isSingleDay: b.isSingleDay,
        adults: b.adults,
        children: b.children,
        totalNights: b.totalNights,
        totalPrice: b.totalPrice,
        specialRequests: b.specialRequests,
        status: b.status,
      }))
    );

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully with all dynamic Greenland Sanctuary data!',
      roomsCount: seededRooms.length,
      reviewsCount: seededReviews.length,
      heroSlidesCount: seededHero.length,
      facilitiesCount: seededFacilities.length,
      bookingsCount: seededBookings.length,
      settings: seededSettings.hotelName,
    });
  } catch (error) {
    console.error('Seeding error:', error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
