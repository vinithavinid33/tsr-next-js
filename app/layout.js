import Navbar from '../src/components/Navbar';
import Footer from '../src/components/Footer';
import '../src/index.css';
   


export const metadata   = {       
  metadataBase: new URL('https://www.tsrconstructions.com'),

  title: {
    default: 'TSR Groups | Civil Construction Company',
    template: '%s | TSR Groups',
  },
  description:
    'TSR Groups offers expert civil construction, design, and ' +
    'development services. We build your dreams with precision ' +
    'and quality across residential and commercial projects.',
  keywords: ['civil construction', 'construction company', 'TSR Groups'],

  openGraph: {
    title: 'TSR Groups | Civil Construction Company',
    description: 'Expert civil construction, design and development.',
    url: 'https://www.tsrconstructions.com',
    siteName: 'TSR Groups and Construction',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: 'TSR Groups | Civil Construction Company',
    description: 'Expert civil construction and development services.',
    images: ['/og-image.jpg'],
  },

  verification: {
    google: 'MKXagf4vhngsQgCtuDyXLFaZbF8clstb_RhMgkne6JM',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <head>
        {/* Google Fonts link from your index.html */}
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&family=Work+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <div id="root">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
