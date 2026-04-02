import "./globals.css";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "PergoClean Ultra v4 | Premium Cleaning Services",
    template: "%s | PergoClean Ultra v4"
  },
  description: "Ultra-premium pergola cleaning with mor-web design. Advanced n8n automation, AOS animations, and enterprise security.",
  keywords: [
    "pergola cleaning",
    "premium cleaning services",
    "bioclimatic pergola",
    "rolling roof cleaning",
    "zipper cleaning",
    "tent cleaning"
  ],
  authors: [{ name: "TozEcoSolutions" }],
  creator: "PergoClean Ultra v4",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "PergoClean Ultra v4 | Premium Services",
    description: "Ultra-premium pergola cleaning with mor-web design",
    siteName: "PergoClean Ultra v4",
    images: [{
      url: "/assets/PergoClean24_02.26_3.png",
      width: 1200,
      height: 1200,
      alt: "PergoClean Ultra v4"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "PergoClean Ultra v4",
    description: "Ultra-premium pergola cleaning services",
    images: ["/assets/PergoClean24_02.26_3.png"]
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "PergoClean Ultra",
    image: `${siteConfig.url}/assets/PergoClean24_02.26_3.png`,
    url: siteConfig.url,
    telephone: siteConfig.phonePrimary,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Timko İş Merkezi, Macun Mahallesi 177. Cadde V8 Kat 1",
      addressLocality: "Yenimahalle",
      addressRegion: "Ankara",
      addressCountry: "TR"
    },
    areaServed: ["Ankara", "Antalya", "Istanbul", "Bodrum", "Izmir"],
    sameAs: siteConfig.socials.map((item) => item.href),
    description: "Ultra-premium pergola cleaning services with mor-web design",
    priceRange: "$$$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00"
    }
  };

  const securityHeaders = `
    <meta http-equiv="X-Content-Type-Options" content="nosniff">
    <meta http-equiv="X-Frame-Options" content="DENY">
    <meta http-equiv="X-XSS-Protection" content="1; mode=block">
    <meta http-equiv="Strict-Transport-Security" content="max-age=31536000; includeSubDomains">
    <meta http-equiv="Content-Security-Policy" content="default-src 'self' https:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: https: blob:; font-src 'self' https: data:;">
  `;

  return (
    <html lang="en">
      <head>
        {/* Premium Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap" rel="stylesheet" />
        
        {/* Font Awesome Pro */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        
        {/* AOS Animation Library */}
        <link href="https://unpkg.com/aos@2.3.4/dist/aos.css" rel="stylesheet" />
        
        {/* Swiper */}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
        
        {/* Animate.css */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
        
        {/* Security Headers */}
        <meta http-equiv="X-Content-Type-Options" content="nosniff" />
        <meta http-equiv="X-Frame-Options" content="DENY" />
        <meta http-equiv="X-XSS-Protection" content="1; mode=block" />
        <meta http-equiv="Strict-Transport-Security" content="max-age=31536000; includeSubDomains" />
        
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        
        {/* AOS Script */}
        <script src="https://unpkg.com/aos@2.3.4/dist/aos.js" />
        <script dangerouslySetInnerHTML={{
          __html: `
            AOS.init({
              duration: 1000,
              easing: 'ease-in-out',
              once: true,
              offset: 100,
              delay: 0,
              anchorPlacement: 'top-bottom'
            });
          `
        }} />
        
        {/* Particles.js */}
        <script src="https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js" />
        <script dangerouslySetInnerHTML={{
          __html: `
            if (typeof particlesJS !== 'undefined') {
              particlesJS('hero-particles', {
                particles: {
                  number: { value: 80, density: { enable: true, value_area: 800 } },
                  color: { value: ['#F472B6', '#FBBF24', '#6B21A8'] },
                  shape: { type: 'circle' },
                  opacity: { value: 0.5, random: true },
                  size: { value: 3, random: true },
                  line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#F472B6',
                    opacity: 0.4,
                    width: 1
                  },
                  move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                  }
                },
                interactivity: {
                  detect_on: 'canvas',
                  events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                  },
                  modes: {
                    grab: { distance: 140, line_linked: { opacity: 1 } },
                    push: { particles_nb: 4 }
                  }
                },
                retina_detect: true
              });
            }
          `
        }} />
      </body>
    </html>
  );
}
