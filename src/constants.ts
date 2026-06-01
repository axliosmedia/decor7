import { TrustMetric, Service, ValuePillar, GalleryItem, Testimonial, ProcessStep, ContactDetail } from "./types";

export const BRAND_NAME = "Decor7";
export const BRAND_TAGLINE = "Style Your Space";

export const HERO_SLIDES = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1600&q=80"
];

export const TRUST_METRICS: TrustMetric[] = [
  { id: "rating", value: "5.0 Stars", label: "Google Rating", iconName: "star" },
  { id: "clients", value: "100+", label: "Happy Clients", iconName: "users" },
  { id: "quality", value: "Premium", label: "Quality Materials", iconName: "shield" },
  { id: "fit", value: "Expert", label: "Professional Fit", iconName: "hammer" }
];

export const SERVICES: Service[] = [
  {
    id: "curtains",
    title: "Curtains & Drapes",
    description: "Luxury fabric sets, drapes, and shears tailored with perfect pleats for modern window casings.",
    iconName: "scissors"
  },
  {
    id: "sofas",
    title: "Custom Sofas & Upholstery",
    description: "Tailor-made sofas, headboard cushioning, and restyling fabrics that redefine relaxation.",
    iconName: "armchair"
  },
  {
    id: "wallpapers",
    title: "Wallpaper Installation",
    description: "Elegant floral, high-texture minimalist, and customized 3D wallpapers crafted for accent walls.",
    iconName: "brush"
  },
  {
    id: "flooring",
    title: "Wooden Flooring",
    description: "Durable, moisture-resistant laminated and real hardwood planks featuring robust warranties.",
    iconName: "grid"
  },
  {
    id: "blinds",
    title: "Blinds",
    description: "Zebra blinds, vertical shutters, and motorized solar shades for complete ambient light control.",
    iconName: "sliders"
  },
  {
    id: "beds",
    title: "Beds & Headboards",
    description: "Elegant posture headboards and customized structural beds that harmonize Master suite interiors.",
    iconName: "bed"
  },
  {
    id: "furnishings",
    title: "Home Furnishing Solutions",
    description: "Luxury bedsheets, supportive pillows, custom cushions, table runners and linen coordinates.",
    iconName: "sparkles"
  },
  {
    id: "styling",
    title: "Interior Styling",
    description: "Holistic aesthetic planning, color pairing templates, and spacing guides for Pune homeowners.",
    iconName: "palette"
  }
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "materials",
    title: "Premium Materials",
    description: "Authentic brands and top-tier weaves that endure the test of time gracefully.",
    iconName: "award"
  },
  {
    id: "designs",
    title: "Modern Designs",
    description: "A carefully updated collection matching contemporary and sleek global interior patterns.",
    iconName: "compass"
  },
  {
    id: "workmanship",
    title: "Excellent Workmanship",
    description: "Precision stitching and neat structural alignments for a polished final look.",
    iconName: "star"
  },
  {
    id: "budget",
    title: "Budget-Friendly Options",
    description: "Affordable luxury, assuring high aesthetic appeal across a range of price brackets.",
    iconName: "piggy"
  },
  {
    id: "suggestions",
    title: "Personal Suggestions",
    description: "Interactive consultations mapping materials perfectly with your structural layouts.",
    iconName: "userCheck"
  },
  {
    id: "support",
    title: "After-Sales Support",
    description: "Continued maintenance advice and rapid resolutions for our regular customers.",
    iconName: "heart"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Showroom Premium Fabrics",
    category: "Curtains",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipOCOdvEpNI7tfARuGE1h0XRyMhgGfwAMQGGa1NR=w243-h304-n-k-no-nu"
  },
  {
    id: "gal-2",
    title: "Luxury Textured Wallcoverings",
    category: "Wallpaper",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipOz4xdDwSOxJ6eAVJS6-WY5ydiBSrVKHRBZ6vt2=w243-h203-n-k-no-nu"
  },
  {
    id: "gal-3",
    title: "Custom Mattress & Bed Linens",
    category: "Upholstery",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipMLpdgMW5SMpccGePrdHfjpnXhkXec3cOvuha71=w243-h174-n-k-no-nu"
  },
  {
    id: "gal-4",
    title: "Modern Custom Valances",
    category: "Curtains",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipNswP28LBOMOt849W26cFpxbVGLqe3rthDFaIS3=w243-h174-n-k-no-nu"
  },
  {
    id: "gal-5",
    title: "Senior Sofa Weaving Samples",
    category: "Upholstery",
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipMkjBQDmgoPPMnJkGooK8eWtx9teTMWs7DiKDh-=w243-h174-n-k-no-nu"
  },
  {
    id: "gal-6",
    title: "Master Bedroom Transformation",
    category: "Home Makeover",
    imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=640&q=80"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    quote: "The fabric quality is superb and requires very little maintenance. The curtain drapes were stitched exactly to size, and team alignment was perfect.",
    author: "Ravish Sheth",
    avatar: "RS",
    rating: 5
  },
  {
    id: "review-2",
    quote: "Outstanding workmanship and finishing. The custom upholstery cushion work on my old sofa left it looking completely imported and sleek. Highly recommended!",
    author: "Ankit Matkar",
    avatar: "AM",
    rating: 5
  },
  {
    id: "review-3",
    quote: "Great collection of modern curtain fabrics and designs. They came to Narayan Peth for measurements on the same day and fitted them flawlessly.",
    author: "Tejas Mehta",
    avatar: "TM",
    rating: 5
  },
  {
    id: "review-4",
    quote: "Excellent quality and value for money. They had customized wooden flooring samples with precise pricing worksheets that easily fit into our home renovation budget.",
    author: "Mahesh Bhattad",
    avatar: "MB",
    rating: 5
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Consultation",
    description: "We talk spacing layouts, curtains sizing, styles preferences, and primary budgets."
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Material Selection",
    description: "Choose from high-thread weaves, wooden laminates, or textured wallpapers."
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Design Planning",
    description: "Generating structural drawings, stitching lengths worksheets and alignments mapping."
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Installation",
    description: "Professional in-house physical mounting, curtain rod casing and wall hanging."
  },
  {
    id: "step-5",
    stepNumber: "05",
    title: "Final Styling",
    description: "Polishing woodwork, curtains steaming, placement adjustments and handovers."
  }
];

export const CONTACT_DETAILS: ContactDetail[] = [
  {
    id: "contact-address",
    title: "Address Location",
    value: "Shop No 3, Akshaya Building, 216 NC Kelkar Road, Narayan Peth, Pune, Maharashtra 411030",
    iconName: "mapPin"
  },
  {
    id: "contact-phone",
    title: "Call Sales Direct",
    value: "+91 87934 55897",
    iconName: "phone"
  },
  {
    id: "contact-hours",
    title: "Showroom Hours",
    value: "Monday - Sunday (Open 10:00 AM - 9:00 PM)",
    iconName: "clock"
  }
];
