import type { Metadata, Viewport } from 'next';
import './globals.css';
import Link from 'next/link';
import { Flame, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('https://timber-find.vercel.app'),
  title: {
    default: 'TimberFind | Location-Based Seasoned Firewood Directory',
    template: '%s | TimberFind',
  },
  description:
    'Find dry, seasoned firewood suppliers near you. Detailed local insights including oak vs pine, bulk cords, campfire bundles, weekend hours, and home delivery.',
  keywords: [
    'firewood near me',
    'dry firewood',
    'seasoned firewood',
    'firewood delivery',
    'cord of wood',
    'campfire wood bundles',
    'oak firewood',
    'local firewood suppliers',
    'firewood delivery near me',
  ],
  authors: [{ name: 'TimberFind Team' }],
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://timber-find.vercel.app',
    title: 'TimberFind | Location-Based Seasoned Firewood Directory',
    description:
      'Find dry, seasoned firewood suppliers near you. Compare oak vs pine, bulk cords, campfire bundles, weekend hours, and driveway delivery options.',
    siteName: 'TimberFind',
    images: [
      {
        url: 'https://timber-find.vercel.app/images/og-image.png',
        secureUrl: 'https://timber-find.vercel.app/images/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'TimberFind - Location-Based Seasoned Firewood Directory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TimberFind | Location-Based Seasoned Firewood Directory',
    description:
      'Find dry, seasoned firewood suppliers near you. Detailed local insights including oak vs pine, bulk cords, campfire bundles, weekend hours, and home delivery.',
    images: ['https://timber-find.vercel.app/images/og-image.png'],
  },
  icons: {
    icon: [
      { url: 'https://timber-find.vercel.app/images/favicon.png', type: 'image/png' },
      { url: 'https://timber-find.vercel.app/favicon.ico' },
    ],
    shortcut: 'https://timber-find.vercel.app/favicon.ico',
    apple: 'https://timber-find.vercel.app/images/favicon.png',
  },
  other: {
    'geo.region': 'US',
    'geo.placename': 'United States',
    'geo.position': '37.0902;-95.7129',
    ICBM: '37.0902, -95.7129',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0c0a09',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="https://timber-find.vercel.app/images/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="https://timber-find.vercel.app/images/favicon.png" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="TimberFind" />
        <meta property="og:title" content="TimberFind | Location-Based Seasoned Firewood Directory" />
        <meta property="og:description" content="Find dry, seasoned firewood suppliers near you. Compare oak vs pine, bulk cords, campfire bundles, weekend hours, and driveway delivery options." />
        <meta property="og:image" content="https://timber-find.vercel.app/images/og-image.png" />
        <meta property="og:image:secure_url" content="https://timber-find.vercel.app/images/og-image.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://timber-find.vercel.app/images/og-image.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'TimberFind',
              url: 'https://timber-find.vercel.app',
              description:
                'Location-Based Firewood Directory to find dry seasoned wood, bulk cords, and local delivery.',
              image: 'https://timber-find.vercel.app/images/og-image.png',
              spatialCoverage: {
                '@type': 'Place',
                geo: {
                  '@type': 'GeoShape',
                  box: '24.396308 -124.848974 49.384358 -66.885444',
                },
              },
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://timber-find.vercel.app/firewood/{search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col justify-between bg-stone-950 text-stone-100 antialiased selection:bg-amber-500 selection:text-stone-950">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-40 bg-stone-950/80 backdrop-blur-md border-b border-stone-800">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
                <Flame className="w-5 h-5 text-stone-950 fill-stone-950" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-stone-100 group-hover:text-amber-400 transition-colors">
                Timber<span className="text-amber-500">Find</span>
              </span>
            </Link>

            <nav className="flex items-center gap-4 text-sm font-semibold">
              <Link
                href="/firewood"
                className="text-stone-300 hover:text-amber-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-stone-900"
              >
                All Cities
              </Link>
              <Link
                href="/firewood/california/redding"
                className="bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-stone-950 transition-all px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs sm:text-sm font-bold"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Explore Redding</span>
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-stone-900 border-t border-stone-800 py-10 mt-16 text-stone-400 text-sm">
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <span className="font-bold text-stone-200">TimberFind Directory</span>
              <span className="text-stone-600">|</span>
              <span>Local Seasoned Wood Search</span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-xs text-stone-400">
              <Link href="/firewood/california" className="hover:text-amber-400 transition-colors">
                California Firewood
              </Link>
              <Link href="/firewood/oregon" className="hover:text-amber-400 transition-colors">
                Oregon Firewood
              </Link>
              <Link href="/firewood/washington" className="hover:text-amber-400 transition-colors">
                Washington Firewood
              </Link>
              <Link href="/firewood/colorado" className="hover:text-amber-400 transition-colors">
                Colorado Firewood
              </Link>
            </div>

            <p className="text-xs text-stone-500">
              &copy; {new Date().getFullYear()} TimberFind. Mobile-First Firewood Directory.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
