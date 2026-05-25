import type {Metadata} from 'next';
import { Inter, Playfair_Display, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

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
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rock Visuals | Photography & Videography',
    description: 'Professional Photography & Videography by Peter Kalipinde in Mulanje, Malawi.',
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
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="font-sans text-white bg-green-950 antialiased selection:bg-yellow-500 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
