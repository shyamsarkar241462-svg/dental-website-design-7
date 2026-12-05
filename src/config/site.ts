export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  humanTitle: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  duration: string;
  badge?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export interface LocalityItem {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface OpeningHoursItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface TeamMember {
  name: string;
  role: string;
  note: string;
  initials: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  context: string;
  initials: string;
  treatment: string;
  rating: number;
  date: string;
  text: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  personalDetail: string;
  locationBadge: string;
  quote: string;
  bio: string;
  letter: string;
  credentials: string[];
}

export interface SiteConfig {
  shortName: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
    parkingNote: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  hero: {
    pill: string;
    headline: string;
    subheadline: string;
    microItems: string[];
    image: string;
    floatingBadge: string;
  };
  safeSpacePillars: { title: string; description: string }[];
  firstVisitSteps: { step: string; title: string; description: string }[];
  teamMembers: TeamMember[];
  doctor: DoctorProfile;
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane',
  subtitle: 'FAMILY & GENTLE DENTISTRY',
  name: 'Arvane Dental Clinic',
  niche: 'Dentist',
  nicheLabel: 'Family Dental Clinic',
  tagline: 'Gentle, unhurried dental care for Jaipur families.',
  description:
    'Warm, anxiety-free family dentistry in Raja Park, Jaipur led by Dr. Aian Khan. Gentle kids checkups, painless root canals, clear aligners & implants.',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'care@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (Near Bees Dukaan)',
    parkingNote: 'Easy step-free ground-floor access & dedicated car parking right outside.',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (Calm Family Slots)',
    },
  ],
  hero: {
    pill: 'Welcoming Jaipur Families Since 2016',
    headline: 'Dental care that listens first, and never rushes you.',
    subheadline:
      'Whether it’s your child’s first checkup or you’ve been nervous about visiting a dentist for years—we’ve built a calm, judgment-free space where you feel heard.',
    microItems: [
      '30-Min Unhurried Slots',
      'Kid & Senior Friendly Space',
      'Zero Judgment',
    ],
    image: '/images/hero-studio.jpg',
    floatingBadge: '4.9 ★ Loved by 600+ Local Families',
  },
  safeSpacePillars: [
    {
      title: 'No Rushed 5-Minute Appointments',
      description:
        'We keep generous buffer time between every visit so every question you have is answered calmly.',
    },
    {
      title: 'Calm, Sensory-Friendly Space',
      description:
        'Warm daylight, comfortable seating, soft music, and zero harsh hospital smells or loud waiting rooms.',
    },
    {
      title: 'Direct WhatsApp Support',
      description:
        'Have a small worry before or after your visit? Message our care team directly on WhatsApp.',
    },
  ],
  firstVisitSteps: [
    {
      step: 'Step 1',
      title: 'Warm Welcome (No Paperwork Stress)',
      description:
        'Arrive 5 minutes early, enjoy a cup of herbal tea or water in our quiet lounge while we handle everything.',
    },
    {
      step: 'Step 2',
      title: 'An Unhurried Conversation',
      description:
        'Before any exam or X-ray, we simply sit and listen to your story, past experiences, and comfort level.',
    },
    {
      step: 'Step 3',
      title: 'A Gentle Plan Together',
      description:
        'Zero pressure to start on the spot. You decide the pace, and we stay connected with you on WhatsApp.',
    },
  ],
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Founder & Lead Family Dentist',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years Caring for Jaipur Families',
    personalDetail: 'Avid masala chai drinker, weekend gardener & proud dad in Jaipur',
    locationBadge: 'Raja Park, Jaipur',
    quote:
      'You should never have to feel embarrassed about how long it has been since your last dental visit.',
    bio: 'Dr. Aian Khan started Arvane Dental Clinic with one simple goal: to build a dental studio where nervous adults, elderly parents, and young children feel genuinely safe.',
    letter:
      'So many patients walk in apologizing for avoiding the dentist out of fear of pain or judgment. We created this space to replace cold clinical rush with warm conversation, numbing gels before every step, and honest guidance at your own pace.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology',
      'Gentle numbing-first protocol for anxious patients & kids',
      '7-step Class-B autoclave sterilisation for complete peace of mind',
    ],
  },
  teamMembers: [
    {
      name: 'Priya Sharma',
      role: 'Patient Care Coordinator',
      note: 'Welcomes you at the lounge & manages calm, zero-wait scheduling.',
      initials: 'PS',
    },
    {
      name: 'Dr. Neha Verma',
      role: 'Associate Pediatric & Restorative Dentist',
      note: 'Specialises in gentle Tell-Show-Do visits for children.',
      initials: 'NV',
    },
    {
      name: 'Rohan Meena',
      role: 'Sterilisation & Digital Scan Lead',
      note: 'Ensures sealed Class-B sterile pouches & 60-second 3D scans.',
      initials: 'RM',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      name: 'Meera',
      context: 'Mom of a 5-year-old • Adarsh Nagar',
      initials: 'MK',
      treatment: 'Kids & Clear Aligners',
      rating: 5,
      date: '1 month ago',
      text: 'My 5-year-old used to cry at every clinic, but here he actually looks forward to visiting! They explained everything gently with zero rush.',
    },
    {
      id: 'rev-2',
      name: 'Raghavendra',
      context: 'Overcame 8-year dental fear • Raja Park',
      initials: 'RS',
      treatment: 'Painless Root Canal',
      rating: 5,
      date: '2 weeks ago',
      text: 'I avoided dentists for 8 years out of fear. Dr. Aian Khan listened patiently, used numbing gel first, and I didn’t feel a thing.',
    },
    {
      id: 'rev-3',
      name: 'Ankur',
      context: 'Brought his senior father • Tilak Nagar',
      initials: 'AA',
      treatment: 'Gentle Dental Implant',
      rating: 5,
      date: '3 weeks ago',
      text: 'Easy ground-floor access for my father, warm tea while we waited 5 minutes, and crystal-clear honest advice without pushing extra procedures.',
    },
  ],
  services: [
    {
      id: 'kids-preventive',
      slug: 'kids-preventive-dentistry-jaipur',
      title: 'Kids & Preventive Care',
      humanTitle: 'Gentle Kids Dentistry',
      category: 'General',
      shortDescription:
        'Calm, fear-free checkups and cavity protection where your child feels safe, heard, and never rushed.',
      fullDescription:
        'Calm, fear-free paediatric dental visits designed so kids actually enjoy their checkups.',
      priceRange: '₹800 – ₹2,500',
      duration: '30 Mins',
      featuredTier: 'standard',
      iconName: 'Baby',
      procedureSteps: [
        'Tell-Show-Do gentle introduction for your child',
        'Painless checkup, fluoride varnish or sealants',
        'Warm brushing guidance for parents & kids',
      ],
      faqs: [
        {
          question: 'What if my child cries or is scared during the first visit?',
          answer:
            'That is completely okay. We never force any procedure—we start by just letting them sit, chat, and get comfortable.',
        },
      ],
    },
    {
      id: 'painless-root-canal',
      slug: 'painless-root-canal-jaipur',
      title: 'Painless Root Canal',
      humanTitle: 'Anxiety-Free Pain Relief',
      category: 'General',
      shortDescription:
        'For toothaches you’ve been putting off out of fear—topical numbing gel and calm single-sitting care.',
      fullDescription:
        'Apex-locator guided single-sitting root canal therapy with painless numbing gel and gentle pacing.',
      priceRange: '₹4,500 – ₹7,500',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'HeartHandshake',
      procedureSteps: [
        'Digital X-ray & soothing topical numbing gel first',
        'Quiet, unhurried rotary cleaning in one sitting',
        'Comfortable ceramic/zirconia crown fit',
      ],
      faqs: [
        {
          question: 'Can I ask the doctor to pause anytime during the procedure?',
          answer:
            'Always. We use a simple hand-raise signal so you are in complete control at every moment.',
        },
      ],
    },
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'Dental Implants',
      humanTitle: 'Comfortable Tooth Replacement',
      category: 'Implants',
      shortDescription:
        'Help parents and adults chew comfortably again with gentle keyhole zirconia & titanium implants.',
      fullDescription:
        'Guided keyhole implant placement with 3D CBCT planning for rapid, comfortable healing.',
      priceRange: '₹22,000 – ₹45,000',
      duration: 'From 1-Day Loading',
      badge: 'Senior Friendly',
      featuredTier: 'primary',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT digital jaw scan & unhurried explanation',
        'Gentle keyhole placement under local anaesthesia',
        'Custom shade-matched zirconia crown',
      ],
      faqs: [
        {
          question: 'Is this safe for senior citizens with diabetes or BP?',
          answer:
            'Yes, we coordinate carefully with your medical history and use minimally invasive keyhole techniques.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Clear Aligners & Braces',
      humanTitle: 'Comfortable Clear Aligners',
      category: 'Cosmetic',
      shortDescription:
        'Straighten teeth gently without sharp metal wires or messy putty impressions.',
      fullDescription:
        'Custom 3D-printed clear aligners designed for teens and adults who want comfortable care.',
      priceRange: '₹45,000 – ₹1,10,000',
      duration: '6–14 Months',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        'Zero-mess 3D intraoral scan',
        'Custom sequential aligner trays',
        'Gentle progress check-ins',
      ],
      faqs: [
        {
          question: 'Do clear aligners hurt?',
          answer: 'Only mild pressure for the first 1–2 days of a new tray, far gentler than metal braces.',
        },
      ],
    },
    {
      id: 'smile-makeover',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Smile Makeover & Veneers',
      humanTitle: 'Natural Smile Restoration',
      category: 'Cosmetic',
      shortDescription:
        'Restore chipped or worn teeth gently so your smile still looks like you—never artificial.',
      fullDescription:
        'Minimally invasive E-max porcelain crafted for natural warmth and facial harmony.',
      priceRange: '₹12,000 – ₹18,000 / tooth',
      duration: '2–3 Visits',
      featuredTier: 'dark',
      iconName: 'Sparkles',
      procedureSteps: [
        'Digital smile preview & conversation',
        'Conservative enamel prep & 3D scan',
        'Bonding of natural-shade porcelain veneers',
      ],
      faqs: [
        {
          question: 'Will my teeth look natural?',
          answer: 'Yes, we match your natural enamel warmth and proportions.',
        },
      ],
    },
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: 'Laser Teeth Whitening',
      humanTitle: 'Gentle Smile Brightening',
      category: 'Cosmetic',
      shortDescription:
        'Lift deep tea and coffee stains comfortably in 45 minutes with desensitising mineral care.',
      fullDescription:
        'Desensitising-infused Diode laser whitening tailored for sensitive teeth.',
      priceRange: '₹7,500 – ₹12,000',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'Sun',
      procedureSteps: [
        'Gentle polishing & shade check',
        'Gum barrier protection & soothing mineral gel',
        'Cold-light laser brightening',
      ],
      faqs: [
        {
          question: 'Is it safe if I have sensitive teeth?',
          answer: 'Yes, we apply soothing desensitising paste before and after.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Behind Ramada Hotel', '2 mins from Bees Dukaan', 'Ground-floor access'],
      description:
        'Located in a quiet lane behind Ramada Hotel in Raja Park, Arvane Dental Clinic welcomes Jaipur families with unhurried, fear-free care.',
      highlights: [
        'Step-free ground-floor access & easy parking',
        'Led by Dr. Aian Khan (BDS, MDS)',
        'Warm, sensory-friendly family lounge',
      ],
      faqs: [
        {
          question: 'Is parking available near the Raja Park clinic?',
          answer: 'Yes, dedicated car and two-wheeler parking is available right outside our lane.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park'],
      description:
        'Families from Adarsh Nagar and Jawahar Nagar trust Arvane Dental Clinic for gentle kids dentistry, painless root canals, and senior care.',
      highlights: [
        'Unhurried 30-minute consultation slots',
        'Kid & senior friendly environment',
        'Transparent written care plans',
      ],
      faqs: [
        {
          question: 'Do you offer gentle kids checkups near Adarsh Nagar?',
          answer: 'Yes, just 2 minutes from Bees Dukaan, Adarsh Nagar.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'C-Scheme'],
      description:
        'Calm, judgment-free family dental care and gentle pain relief for residents of Tilak Nagar and C-Scheme.',
      highlights: [
        'Numbing-first painless protocols',
        'Direct WhatsApp support before & after visits',
        'Sunday morning family slots',
      ],
      faqs: [
        {
          question: 'Can we book a Sunday morning family visit from Tilak Nagar?',
          answer: 'Yes, Sunday 11:00 AM – 1:30 PM slots are reserved for calm family visits.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Kya pehli visit par sirf baat aur checkup kar sakte hain bina kisi procedure ke?',
      answer:
        'Bilkul haan. Aapki first visit sirf aapse baat karne, aapka comfort level samajhne aur gentle checkup ke liye hoti hai—koi pressure nahi.',
    },
    {
      question: 'Kya mere bachche ya senior parents ke liye clinic space safe aur comfortable hai?',
      answer:
        'Haan, humara clinic ground-floor par hai with easy parking, soft warm lighting, aur kids ke liye gentle Tell-Show-Do approach.',
    },
    {
      question: 'Kya saari baatein aur medical history 100% private rahengi?',
      answer:
        '100% haan. Har patient ke liye single-room private consultation hota hai—koi crowded waiting room nahi.',
    },
    {
      question: 'Agar mujhe appointment reschedule karna pade toh kya easy hai?',
      answer:
        'Bahut easy hai—bas WhatsApp par ek message bhej dein aur hum bina kisi cancellation fee ke naya slot set kar denge.',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 600,
  },
};
