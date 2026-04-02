export const siteConfig = {
  name: "PergoClean Ultra v4",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pergoclean4.vercel.app",
  description: "Ultra-premium pergola cleaning services with mor-web design. Advanced automation, AOS animations, and enterprise security.",
  phonePrimary: "+90 536 773 14 04",
  phoneSecondary: "+90 530 955 00 28",
  email: "Merhaba@pergoclean.com.tr",
  address: "Timko İş Merkezi, Macun Mahallesi 177. Cadde V8 Kat 1, Yenimahalle / Ankara, Turkey",
  socials: [
    { label: "Instagram", href: "https://instagram.com/PergoClean", icon: "fa-instagram" },
    { label: "TikTok", href: "https://tiktok.com/@PergoClean", icon: "fa-tiktok" },
    { label: "YouTube", href: "https://youtube.com/@PergoClean", icon: "fa-youtube" },
    { label: "Pinterest", href: "https://pinterest.com/PergoClean", icon: "fa-pinterest" },
    { label: "LinkedIn", href: "https://linkedin.com/company/pergoclean", icon: "fa-linkedin" }
  ],
  languages: [
    { code: "tr", label: "TR", name: "Türkçe" },
    { code: "en", label: "EN", name: "English" },
    { code: "de", label: "DE", name: "Deutsch" },
    { code: "ru", label: "RU", name: "Русский" }
  ]
};

export const pricing = {
  light: 200,
  medium: 300,
  heavy: 400,
  replacementRange: "50 m² average 70,000 TL – 90,000 TL",
  currency: "TL"
};

export const seoKeywords = [
  "pergola cleaning",
  "premium cleaning services",
  "bioclimatic pergola",
  "rolling roof cleaning",
  "zipper cleaning ankara",
  "tent cleaning",
  "pergola cleaning antalya",
  "pergola led replacement",
  "pergola fabric cleaning",
  "luxury cleaning turkey"
];

export const features = [
  {
    icon: "fa-gem",
    title: "Ultra-Premium Quality",
    description: "Enterprise-grade cleaning with mor-web design excellence",
    color: "primary"
  },
  {
    icon: "fa-shield-halved",
    title: "Enterprise Security",
    description: "Advanced security headers and data protection",
    color: "gold"
  },
  {
    icon: "fa-wand-magic-sparkles",
    title: "Advanced Animations",
    description: "AOS + Particles.js for immersive experience",
    color: "accent"
  },
  {
    icon: "fa-layer-group",
    title: "Mega Menu Navigation",
    description: "3-column visual preview menu system",
    color: "primary"
  },
  {
    icon: "fa-bolt",
    title: "Performance Optimized",
    description: "Lightning-fast load times and smooth interactions",
    color: "gold"
  },
  {
    icon: "fa-mobile-screen",
    title: "Responsive Perfection",
    description: "Mobile-first design with advanced breakpoints",
    color: "accent"
  }
];

export const stats = {
  customers: "500+",
  systems: "2000+",
  satisfaction: "95%",
  years: "15+"
};

export const services = [
  {
    icon: "fa-brush",
    title: "Deep Cleaning",
    description: "Professional deep cleaning for pergola, bioclimatic, and tent systems",
    color: "primary",
    tags: ["Pergola", "Bioclimatic", "Tent"]
  },
  {
    icon: "fa-lightbulb",
    title: "LED Maintenance & Replacement",
    description: "Complete LED system replacement and color customization",
    color: "gold",
    tags: ["LED", "RGB", "Smart"]
  },
  {
    icon: "fa-palette",
    title: "Color Renewal",
    description: "LED colorization and surface appearance renewal",
    color: "accent",
    tags: ["Color", "Renewal", "Premium"]
  },
  {
    icon: "fa-wind",
    title: "Zipper Cleaning",
    description: "Specialized cleaning for zipper systems with track maintenance",
    color: "petrol",
    tags: ["Zipper", "Track", "Care"]
  }
];

export const testimonials = [
  {
    name: "Mehmet Yılmaz",
    location: "Çankaya, Ankara",
    text: "Restaurant pergola fabric was very dirty. Instead of replacing, we saved money and time with PergoClean. Like new!",
    rating: 5,
    image: "/assets/references/customer-1.svg"
  },
  {
    name: "Ayşe Demir",
    location: "Keçiören, Ankara",
    text: "Cafe pergola LEDs were broken. They did both cleaning and LED replacement. Very professional team!",
    rating: 5,
    image: "/assets/references/customer-2.svg"
  },
  {
    name: "Can Öztürk",
    location: "Yenimahalle, Ankara",
    text: "Contacted via WhatsApp. Got quote same day, cleaning done next day. Amazing service!",
    rating: 5,
    image: "/assets/references/customer-3.svg"
  }
];

export const faqs = [
  {
    question: "How long does pergola cleaning take?",
    answer: "Depending on site conditions, most cleaning is completed within a day. No disassembly required, minimal disruption to your business."
  },
  {
    question: "What types of fabrics do you clean?",
    answer: "We work with pergola, zipper, rolling roof, tent, and many technical outdoor fabrics. Special chemicals for PVC coated polyester."
  },
  {
    question: "How is pricing determined?",
    answer: "Based on m², dirt level, access difficulty, and additional LED/maintenance needs. Get instant quote via our calculator."
  },
  {
    question: "Do you do LED replacement?",
    answer: "Yes. We provide replacement and colorization for faulty or aged LED systems. All processes recorded."
  },
  {
    question: "How do I make an appointment?",
    answer: "You can start the survey and pricing process via WhatsApp, phone, or our online form. n8n automation ensures instant response."
  },
  {
    question: "Is there a warranty after cleaning?",
    answer: "We provide maintenance recommendations and recorded process delivery. Satisfaction guaranteed on all services."
  }
];
