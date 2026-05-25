import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const DEFAULT_PRICING = [
  { id: '1', service: 'MUSIC VIDEO', price: 'MWK 100,000.00', category: 'Videography' },
  { id: '2', service: 'STOOL SESSION', price: 'MWK 50,000.00', category: 'Photography' },
  { id: '3', service: 'SOCIAL MEDIA CLIP', price: 'MWK 25,000.00', category: 'Videography' },
  { id: '4', service: 'HD PHOTO', price: 'MWK 3,000', category: 'Photography' }
];

export async function GET() {
  try {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      return NextResponse.json(DEFAULT_PRICING);
    }
    const url = `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/raw/upload/rockvisuals/pricing.json?t=${Date.now()}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
  } catch (error) {
    console.warn("Failed to fetch pricing from Cloudinary, using defaults.", error);
  }
  return NextResponse.json(DEFAULT_PRICING);
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY) {
      return NextResponse.json({ error: "Cloudinary not configured" }, { status: 500 });
    }

    const jsonString = JSON.stringify(data);
    const base64Data = Buffer.from(jsonString).toString('base64');
    const dataUri = `data:application/json;base64,${base64Data}`;

    await cloudinary.uploader.upload(dataUri, {
      resource_type: 'raw',
      public_id: 'rockvisuals/pricing.json',
      overwrite: true,
      invalidate: true
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Pricing update error:", error);
    return NextResponse.json({ error: error.message || 'Failed to update pricing' }, { status: 500 });
  }
}
