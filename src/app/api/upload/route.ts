import { NextRequest, NextResponse } from 'next/server';
import { uploadImageToCloudinary } from '@/lib/cloudinary';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { imageBase64, folder } = data;

    if (!imageBase64) {
      return NextResponse.json(
        { success: false, message: 'No image base64 data provided' },
        { status: 400 }
      );
    }

    const uploadRes = await uploadImageToCloudinary(imageBase64, folder || 'greenland-hotel');

    if (uploadRes.success) {
      return NextResponse.json({
        success: true,
        url: uploadRes.url,
        publicId: uploadRes.publicId,
      });
    }

    return NextResponse.json(
      { success: false, message: 'Cloudinary upload failed', error: uploadRes.error },
      { status: 500 }
    );
  } catch (error) {
    console.error('Upload route error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error uploading image', error },
      { status: 500 }
    );
  }
}
