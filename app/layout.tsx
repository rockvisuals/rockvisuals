import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Rock Visuals | Photography & Videography in Mulanje',
  description: 'Professional Photography, Videography, Graphic Design, and Printing by Peter Kalipinde in Mulanje, Malawi. We capture your best moments.',
  keywords: ['Photography Mulanje', 'Videography Malawi', 'Graduation Photos Mulanje', 'Wedding Photography Malawi', 'Graphic Design Mulanje', 'Printing Services', 'Peter Kalipinde', 'Rock Visuals'],
  authors: [{ name: 'Peter Kalipinde' }],
  creator: 'Rock Visuals',
  publisher: 'Rock Visuals',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Rock Visuals - Professional Photography in Mulanje',
    description: 'We capture your best moments. Photography, Videography, Graphic Design & Printing in Mulanje.',
    url: 'https://rockvisuals.com',
    siteName: 'Rock Visuals',
    images: [
      {
        url: 'https://picsum.photos/seed/rockhero/1200/630',
        width: 1200,
        height: 630,
        alt: 'Rock Visuals Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rock Visuals | Photography & Videography',
    description: 'Professional Photography & Videography by Peter Kalipinde in Mulanje, Malawi.',
    images: ['https://picsum.photos/seed/rockhero/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="font-sans text-gray-900 antialiased selection:bg-amber-500 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
