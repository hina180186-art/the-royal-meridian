export const WHATSAPP_NUMBER = "923009353482";

export const VENUE_INFO = {
  name: "The Royal Meridian Palace & Marquee",
  shortName: "The Royal Meridian",
  tagline: "Where Royal Heritage Meets Modern Grandeur",
  address: "Main GT Road, Opposite GC University, Gujranwala, Pakistan",
  shortLocation: "GT ROAD • GUJRANWALA",
  phoneDisplay: "+92 300 9353482",
  email: "concierge@royalmeridian.pk",
  timings: "Daily Consultations: 11:00 AM – 10:00 PM",
  googleRating: 4.9,
  googleReviewCount: 139,
  shifts: [
    {
      id: "lunch",
      label: "Lunch Shift",
      time: "1:00 PM – 5:00 PM",
    },
    {
      id: "dinner",
      label: "Dinner Shift",
      time: "7:00 PM – 11:30 PM",
    },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export interface HallSpec {
  id: string;
  name: string;
  subtitle: string;
  capacityLabel: string;
  maxGuests: number;
  minGuests: number;
  areaSqFt: string;
  roundTableCapacity: number;
  vipLoungeCapacity: number;
  ceilingHeight: string;
  bridalSuite: string;
  chandeliers: string;
  idealFor: string[];
  description: string;
  image: string;
  features: string[];
}

export const HALLS: HallSpec[] = [
  {
    id: "imperial-grand-hall",
    name: "Imperial Grand Hall",
    subtitle: "Monumental Ballroom",
    capacityLabel: "Up to 1,000 Guests",
    maxGuests: 1000,
    minGuests: 350,
    areaSqFt: "18,500 sq. ft.",
    roundTableCapacity: 1000,
    vipLoungeCapacity: 750,
    ceilingHeight: "32 ft. Vaulted Dome",
    bridalSuite: "Dual Private Bridal & Groom VIP Suites",
    chandeliers: "14 Custom Bohemian Crystal Chandeliers",
    idealFor: ["Grand Barat", "Royal Walima", "VIP State Galas"],
    description:
      "A sweeping column-free architectural sanctuary crowned by 32-foot gold-leaf arches, bespoke crystal chandeliers, and theatrical acoustic engineering for Gujranwala's most distinguished Barat and Walima receptions.",
    image: "/images/hall-imperial.jpg",
    features: [
      "Pillarless panoramic sightlines to the main stage",
      "Dedicated red-carpet royal Baraat entry foyer",
      "Private Bridal Suite with vanity, safe & en-suite lounge",
      "Concert-grade warm DMX architectural uplighting",
    ],
  },
  {
    id: "royal-courtyard-marquee",
    name: "Royal Courtyard Marquee",
    subtitle: "Garden Cathedral Canopy",
    capacityLabel: "Up to 600 Guests",
    maxGuests: 600,
    minGuests: 200,
    areaSqFt: "12,200 sq. ft.",
    roundTableCapacity: 600,
    vipLoungeCapacity: 480,
    ceilingHeight: "26 ft. Draped Cathedral",
    bridalSuite: "Private Garden Pavilion Bridal Suite",
    chandeliers: "Cascading Crystal & Fairy Canopy",
    idealFor: ["Walima Reception", "Evening Nikah", "Garden Barat"],
    description:
      "Swathed in ivory silk drapery and suspended botanical installations, the Royal Courtyard Marquee blends open-air garden serenity with full climate-controlled luxury.",
    image: "/images/hall-marquee.jpg",
    features: [
      "Fully climate-controlled luxury acoustic marquee",
      "Bespoke floral ceiling rigging & warm canopy lighting",
      "Direct access to landscaped fountain photo courtyard",
      "Dedicated VIP family dining gallery",
    ],
  },
  {
    id: "mehndi-nikah-lounge",
    name: "Mehndi & Nikah Lounge",
    subtitle: "Intimate Heritage Majlis",
    capacityLabel: "Up to 250 Guests",
    maxGuests: 250,
    minGuests: 100,
    areaSqFt: "5,400 sq. ft.",
    roundTableCapacity: 250,
    vipLoungeCapacity: 220,
    ceilingHeight: "18 ft. Carved Jali Ceiling",
    bridalSuite: "Adjacent Velvet Majlis Dressing Suite",
    chandeliers: "Handcrafted Brass & Amber Lanterns",
    idealFor: ["Mehndi", "Dholki", "Intimate Nikah", "Corporate Dinner"],
    description:
      "An intimate jewel-box venue featuring carved Mughal latticework, velvet low-seating majlis alcoves, and warm brass lanterns tailored for vibrant Mehndi nights and sacred Nikah ceremonies.",
    image: "/images/hall-mehndi.jpg",
    features: [
      "Convertible royal dastarkhwan or round-table layout",
      "Integrated dance floor & dholki acoustic stage",
      "Dedicated live chaat & chai courtyard corner",
      "Private family photo backdrop veranda",
    ],
  },
];

export type EventType = "Mehndi" | "Barat" | "Walima" | "Corporate";

export const EVENT_TYPES: EventType[] = ["Mehndi", "Barat", "Walima", "Corporate"];

export interface MenuCourse {
  category: string;
  items: string[];
}

export interface MenuTier {
  id: string;
  name: string;
  tagline: string;
  pricePerHead: number;
  badge?: string;
  highlights: string[];
  courses: MenuCourse[];
}

export const MENU_TIERS: MenuTier[] = [
  {
    id: "silver-banquet",
    name: "Silver Banquet",
    tagline: "Classic Heritage Feast",
    pricePerHead: 2800,
    highlights: [
      "Mint Margarita & Fresh Seasonal Welcome Drinks",
      "Live Chicken Seekh Kabab & Malai Boti BBQ",
      "Signature Chicken Badami Qorma & Lahori Biryani",
      "Live Tandoor Naan & Kashmiri Chai Finale",
    ],
    courses: [
      {
        category: "Welcome Drinks",
        items: ["Fresh Mint Margarita", "Sparkling Peach Cooler", "Chilled Mineral Water"],
      },
      {
        category: "Live BBQ & Kabab Stations",
        items: ["Charcoal Chicken Seekh Kabab", "Creamy Chicken Malai Boti", "Tamarind & Mint Chutney"],
      },
      {
        category: "Royal Main Entrees",
        items: [
          "Chicken Badami Qorma",
          "Lahori Zafrani Chicken Biryani",
          "Seasonal Mix Sabzi & Tarka Daal",
        ],
      },
      {
        category: "Salads & Live Tandoor",
        items: ["Russian Salad", "Fresh Garden Green Salad", "Live Roghni Naan & Garlic Naan"],
      },
      {
        category: "Desserts & Chai",
        items: ["Traditional Shahi Tukray", "Peshawari Kheer", "Green Cardamom Tea"],
      },
    ],
  },
  {
    id: "gold-royal",
    name: "Gold Royal",
    tagline: "Signature Barat & Walima Selection",
    pricePerHead: 3800,
    badge: "MOST BOOKED FOR BARAT",
    highlights: [
      "24-Hour Slow-Simmered Mutton Kunna",
      "Afghani Kabuli Pulao with Roasted Almonds & Raisins",
      "Live BBQ: Mutton Seekh, Reshmi Kabab & Kastoori Boti",
      "Continental Counter + Live Hot Jalebi & Pistachio Rabri",
    ],
    courses: [
      {
        category: "Welcome Drinks",
        items: [
          "Rose & Lychee Royal Sherbet",
          "Fresh Mint & Lime Margarita",
          "Roasted Almond Badam Milk (Winter)",
        ],
      },
      {
        category: "Live BBQ & Kabab Stations",
        items: [
          "Prime Mutton Seekh Kabab",
          "Chicken Kastoori Boti",
          "Charcoal Reshmi Kabab",
          "Crispy Finger Fish with Tartar Sauce",
        ],
      },
      {
        category: "Royal Main Entrees",
        items: [
          "Chinioti Mutton Kunna in Clay Handi",
          "Chicken Badami Qorma",
          "Afghani Kabuli Pulao with Raisins & Almonds",
          "Palak Paneer & Zeera Aloo",
        ],
      },
      {
        category: "Continental Counter",
        items: [
          "Creamy Alfredo Fettuccine Pasta",
          "Herb-Crusted Chicken Tarragon",
          "Grilled Seasonal Vegetables",
        ],
      },
      {
        category: "Salads & Live Tandoor",
        items: [
          "Fattoush & Waldorf Salad Bar",
          "Live Kalonji Naan, Roghni Naan & Kandahari Naan",
          "Burani Raita & Plum Chutney",
        ],
      },
      {
        category: "Live Desserts & Chai",
        items: [
          "Live Crispy Jalebi & Saffron Rabri",
          "Gajar Ka Halwa / Gulab Jamun",
          "Pistachio Kashmiri Pink Chai",
        ],
      },
    ],
  },
  {
    id: "imperial-signature",
    name: "Imperial Signature",
    tagline: "Bespoke Nawab Culinary Experience",
    pricePerHead: 4900,
    badge: "ROYAL CONCIERGE CHOICE",
    highlights: [
      "Whole Stuffed Roasted Lamb (Sajji / Raan) Live Carving",
      "Mutton Kunna, Dum Pukht & Chicken Badami Qorma",
      "Full Continental & Pan-Asian Live Wok Station",
      "Live Jalebi, Kunafa, Belgian Gelato & Kashmiri Chai",
    ],
    courses: [
      {
        category: "Welcome Reception & Mocktail Bar",
        items: [
          "Saffron Pomegranate Fizz",
          "Mango Basil Elixir",
          "Artisanal Dates & Stuffed Apricot Platter",
        ],
      },
      {
        category: "Live BBQ, Raan & Seafood Stations",
        items: [
          "Whole Slow-Roasted Mutton Raan Carving Station",
          "Lahori Tawa Fried Rahu Fish",
          "Prime Mutton Chops & Afghani Chicken Tikka",
          "Reshmi Seekh & Malai Boti",
        ],
      },
      {
        category: "Royal Main Entrees",
        items: [
          "Signature Mutton Kunna & Peshawar Dum Pukht",
          "Chicken Badami Qorma in Saffron Gravy",
          "Afghani Pulao & Sindhi Mutton Biryani",
          "Paneer Makhani & Lahori Chargha",
        ],
      },
      {
        category: "Continental & Pan-Asian Counter",
        items: [
          "Beef Medallions in Mushroom Demi-Glace",
          "Chicken Alfredo & Penne Arrabbiata",
          "Live Teppanyaki Chicken Chowmein & Tempura Prawns",
        ],
      },
      {
        category: "Artisanal Salad & Live Tandoor",
        items: [
          "8-Bowl Gourmet Salad & Mezze Hummus Bar",
          "Live Cheese Naan, Roghni Naan & Warqi Paratha",
        ],
      },
      {
        category: "Grand Dessert Atrium",
        items: [
          "Live Pistachio Kunafa & Crispy Jalebi with Rabri",
          "Assorted French Petit Fours & Chocolate Mousse",
          "Samovar Kashmiri Pink Chai & Espresso Bar",
        ],
      },
    ],
  },
];

export interface CateringAddon {
  id: string;
  name: string;
  price: number;
  description: string;
}

export const CATERING_ADDONS: CateringAddon[] = [
  {
    id: "chocolate-fountain",
    name: "Live Chocolate Fountain",
    price: 35000,
    description:
      "Three-tier Belgian milk & dark chocolate cascade with strawberries, brownies, marshmallows, and uniformed attendant.",
  },
  {
    id: "cold-pyro-entry",
    name: "Fireworks & Cold Pyro Entry",
    price: 45000,
    description:
      "Synchronized 12-fountain indoor smokeless cold sparklers for grand Baraat / Couple entrance plus courtyard aerial finale.",
  },
  {
    id: "floral-stage-upgrade",
    name: "Custom Floral Stage Upgrade",
    price: 120000,
    description:
      "Bespoke fresh imported orchids, Dutch roses, and Mughal gold arch framing customized to your bridal ensemble palette.",
  },
];

export interface DecorTheme {
  id: string;
  name: string;
  subtitle: string;
  idealEvent: string;
  lightingMood: string;
  stageStyle: string;
  floralSpec: string;
  description: string;
  image: string;
  swatches: { name: string; hex: string }[];
}

export const DECOR_THEMES: DecorTheme[] = [
  {
    id: "royal-mughal-gold",
    name: "Royal Mughal Gold",
    subtitle: "Regal Obsidian, Crimson & Champagne",
    idealEvent: "Barat & Grand State Receptions",
    lightingMood: "Warm 2700K amber chandelier glow with theatrical stage pin-spots",
    stageStyle: "Carved Mughal cusped arches, velvet royal sofa & brass candelabras",
    floralSpec: "Deep velvet red roses, gold-leaf foliage & hanging jasmine strands",
    description:
      "Inspired by the courtly splendor of Lahore Fort, this signature aesthetic pairs champagne-gold architectural arches with deep crimson roses and dramatic candlelit tablescapes.",
    image: "/images/gallery-stage.jpg",
    swatches: [
      { name: "Champagne Gold", hex: "#D4AF37" },
      { name: "Velvet Obsidian", hex: "#0C0B0E" },
      { name: "Mughal Crimson", hex: "#6E1423" },
      { name: "Warm Ivory", hex: "#F7F3EB" },
    ],
  },
  {
    id: "ivory-crystal-walima",
    name: "Ivory & Crystal Walima",
    subtitle: "Ethereal Pearl, Champagne & Glass",
    idealEvent: "Walima & Formal Afternoon Galas",
    lightingMood: "Soft champagne wash with shimmering crystal prism reflections",
    stageStyle: "Mirrored acrylic aisle, crystal pillars & suspended orchid clouds",
    floralSpec: "White hydrangeas, Phalaenopsis orchids, blush garden roses & eucalyptus",
    description:
      "Luminous and effortlessly serene—cascading white florals and refractive crystal chandeliers transform the banquet hall into a contemporary European-inspired conservatory.",
    image: "/images/gallery-walima.jpg",
    swatches: [
      { name: "Ivory Silk", hex: "#F7F3EB" },
      { name: "Champagne Mist", hex: "#E8C967" },
      { name: "Crystal Silver", hex: "#D9DCE3" },
      { name: "Sage Leaf", hex: "#5A6E58" },
    ],
  },
  {
    id: "vibrant-marigold-mehndi",
    name: "Vibrant Marigold Mehndi",
    subtitle: "Saffron Marigold, Emerald & Brass",
    idealEvent: "Mehndi, Dholki & Mayun Nights",
    lightingMood: "Festive warm amber lanterns with emerald & magenta accent washes",
    stageStyle: "Cushioned Mughal jhoola swing, truck-art brass accents & bolster seating",
    floralSpec: "Fresh orange & yellow marigold garlands, motia jasmine & emerald foliage",
    description:
      "A joyful explosion of heritage craft—fragrant genda phool curtains, hand-beaten brass lanterns, and jewel-toned velvet bolsters set the stage for unforgettable music and dance.",
    image: "/images/hall-mehndi.jpg",
    swatches: [
      { name: "Saffron Marigold", hex: "#F29F05" },
      { name: "Royal Emerald", hex: "#1B3B2B" },
      { name: "Antique Brass", hex: "#D4AF37" },
      { name: "Rani Magenta", hex: "#9E1B52" },
    ],
  },
];

export const STATS = [
  {
    value: 1200,
    suffix: "+",
    decimals: 0,
    label: "Max Guest Capacity",
    sublabel: "Combined palace & foyer",
  },
  {
    value: 350,
    suffix: "+",
    decimals: 0,
    label: "Valet Parking Cars",
    sublabel: "Guarded VIP lot",
  },
  {
    value: 850,
    suffix: "+",
    decimals: 0,
    label: "Royal Weddings Hosted",
    sublabel: "Since inception in Gujranwala",
  },
  {
    value: 4.9,
    suffix: " ★",
    decimals: 1,
    label: "Google Rating",
    sublabel: "139+ Verified Family Reviews",
  },
];

export const AMENITIES = [
  {
    id: "valet",
    title: "Valet & Guarded Parking",
    description:
      "Uniformed valet captains and 24/7 CCTV-monitored parking for 350+ vehicles directly off Main GT Road with separate VIP bridal convoy entry.",
    iconName: "Car" as const,
  },
  {
    id: "generators",
    title: "Dual Backup Generators",
    description:
      "Synchronized industrial dual-diesel power plants guarantee zero-millisecond seamless failover—not a single chandelier flickers.",
    iconName: "Zap" as const,
  },
  {
    id: "bridal-suites",
    title: "Royal Bridal VIP Suites",
    description:
      "Soundproofed private dressing suites equipped with backlit Hollywood vanities, safes, espresso service, and private restrooms for the bride & family.",
    iconName: "Crown" as const,
  },
  {
    id: "hvac",
    title: "Centralized Climate HVAC",
    description:
      "Whisper-quiet central chiller & heating systems engineered for 1,200 guests—crisp summer cooling and cozy winter comfort year-round.",
    iconName: "Wind" as const,
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    family: "Chaudhry Tariq Mahmood & Family",
    event: "Barat • 850 Guests • Imperial Grand Hall",
    quote:
      "Every guest from Lahore and Islamabad asked about the Mutton Kunna and the crystal chandelier hall. The valet team handled 250 cars effortlessly right on GT Road.",
    rating: 5,
  },
  {
    id: "t2",
    family: "Dr. Ayesha & Barrister Hamza Butt",
    event: "Walima • 520 Guests • Royal Courtyard Marquee",
    quote:
      "We wanted an ivory and crystal Walima that felt timeless rather than loud. Their in-house floral team matched our exact mood board, and the live Jalebi counter was unforgettable.",
    rating: 5,
  },
  {
    id: "t3",
    family: "Mian Suleman Cheema",
    event: "Mehndi & Barat • 1,000 Guests",
    quote:
      "Zero power fluctuations, spotless bridal suite for our daughter, and transparent per-head pricing without hidden charges. Truly Gujranwala's finest 5-star marquee.",
    rating: 5,
  },
];

export type GalleryCategory =
  | "All Events"
  | "Barat"
  | "Walima"
  | "Mehndi"
  | "Stage & Floral"
  | "Culinary";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All Events",
  "Barat",
  "Walima",
  "Mehndi",
  "Stage & Floral",
  "Culinary",
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All Events">;
  venue: string;
  caption: string;
  image: string;
  aspect: "portrait" | "landscape";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Imperial Chandelier Barat Reception",
    category: "Barat",
    venue: "Imperial Grand Hall",
    caption: "850-guest Barat dinner under 14 custom Bohemian crystal chandeliers.",
    image: "/images/hall-imperial.jpg",
    aspect: "portrait",
  },
  {
    id: "g2",
    title: "Cold Pyro Royal Aisle Entrance",
    category: "Barat",
    venue: "Imperial Grand Hall",
    caption: "Synchronized smokeless sparkler fountains welcoming the Barat procession.",
    image: "/images/gallery-barat.jpg",
    aspect: "portrait",
  },
  {
    id: "g3",
    title: "Ivory & Crystal Walima Sanctuary",
    category: "Walima",
    venue: "Royal Courtyard Marquee",
    caption: "White hydrangeas, hanging crystal prisms, and warm champagne uplighting.",
    image: "/images/gallery-walima.jpg",
    aspect: "landscape",
  },
  {
    id: "g4",
    title: "Marigold & Brass Majlis Night",
    category: "Mehndi",
    venue: "Mehndi & Nikah Lounge",
    caption: "Fresh genda phool curtains with emerald velvet bolsters and brass lanterns.",
    image: "/images/hall-mehndi.jpg",
    aspect: "portrait",
  },
  {
    id: "g5",
    title: "Mughal Gold Arch Royal Stage",
    category: "Stage & Floral",
    venue: "Imperial Grand Hall",
    caption: "Hand-carved gold filigree arch framed with crimson and blush Dutch roses.",
    image: "/images/gallery-stage.jpg",
    aspect: "portrait",
  },
  {
    id: "g6",
    title: "Chinioti Mutton Kunna & Afghani Feast",
    category: "Culinary",
    venue: "Royal Banquet Kitchen",
    caption: "Slow-cooked Mutton Kunna, saffron Kabuli pulao, and charcoal seekh kababs.",
    image: "/images/catering-feast.jpg",
    aspect: "landscape",
  },
  {
    id: "g7",
    title: "Cathedral Orchid Canopy Marquee",
    category: "Walima",
    venue: "Royal Courtyard Marquee",
    caption: "Draped 26-foot ivory ceiling adorned with cascading orchids and fairy lights.",
    image: "/images/hall-marquee.jpg",
    aspect: "portrait",
  },
  {
    id: "g8",
    title: "Live Jalebi, Rabri & Kashmiri Chai",
    category: "Culinary",
    venue: "Live Dessert Atrium",
    caption: "Artisanal brass kadhai jalebi paired with pistachio rabri and pink samovar chai.",
    image: "/images/gallery-desserts.jpg",
    aspect: "portrait",
  },
  {
    id: "g9",
    title: "Grand Ballroom Candlelit Tablescape",
    category: "Stage & Floral",
    venue: "Imperial Grand Hall",
    caption: "Gold Chiavari seating, crystal stemware, and bespoke floral runners.",
    image: "/images/hero-halls.jpg",
    aspect: "landscape",
  },
];
