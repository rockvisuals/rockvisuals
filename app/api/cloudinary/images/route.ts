import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const folder = searchParams.get('folder') || 'rock_visuals/*';
    const tag = searchParams.get('tag'); // optional tag filtering

    let expression = `folder:${folder}`;
    if (tag && tag !== 'All') {
      expression += ` AND tags:${tag}`;
    }

    const { resources } = await cloudinary.search
      .expression(expression)
      .sort_by('created_at', 'desc')
      .with_field('tags')
      .max_results(50)
      .execute();

    return NextResponse.json({ resources });
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ error: 'Fetch failed', resources: [] }, { status: 500 });
  }
}
