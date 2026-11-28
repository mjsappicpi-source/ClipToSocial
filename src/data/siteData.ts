export type PackageId = 'Starter' | 'Growth' | 'Pro' | 'Not Sure';

export interface PackagePlan {
  id: 'Starter' | 'Growth' | 'Pro';
  name: string;
  launchPrice: number;
  regularPrice: number;
  saveAmount: number;
  discountLabel: string;
  popular?: boolean;
  deliverables: string[];
}

export interface AddOnItem {
  title: string;
  price: string;
}

export interface ReelSample {
  id: string;
  title: string;
  businessType: string;
  durationSeconds: number;
  videoSrc?: string;
  imageSrc: string;
  imageAlt: string;
  platforms: string;
  captionPreview: string;
  instagramHandle?: string;
  instagramInitials?: string;
  instagramCaption?: string;
  beats: {
    timeLabel: string;
    hookOverlay: string;
    subline: string;
    zoomScale: number;
    panX: number;
    panY: number;
  }[];
}

export interface CarouselSample {
  id: string;
  title: string;
  businessType: string;
  imageSrc: string;
  imageAlt: string;
  platforms: string;
  captionPreview: string;
  slides: {
    slideNumber: number;
    kicker: string;
    headline: string;
    body: string;
    imageSrc?: string;
    imageAlt?: string;
  }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ClientTestimonial {
  id: string;
  slotLabel: string;
  isVerified: boolean;
  verifiedRating?: 1 | 2 | 3 | 4 | 5;
  quote: string;
  customerLabel: string;
  businessCategory: string;
  businessName?: string;
  avatarSrc?: string;
}

export const TRUST_HIGHLIGHTS = [
  'No setup fee',
  'Clear monthly limits',
  'We post for you',
  'Delivery within 48–72 business hours',
];

export const WHAT_WE_CREATE = [
  {
    number: '01',
    title: 'Short videos',
    description:
      'Reels, TikToks, and YouTube Shorts with captions, hooks, and clean edits. Videos are up to 30 seconds by default.',
  },
  {
    number: '02',
    title: 'Carousel posts',
    description:
      '5 to 7 slide posts for Instagram and Facebook, designed to be saved and shared.',
  },
  {
    number: '03',
    title: 'Captions and posting',
    description:
      'Captions, hashtags, and hook text written for each post, then scheduled and posted on your platforms.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Send your photos or raw phone videos each week.',
  },
  {
    step: '2',
    title: 'We create your short videos and carousels with captions.',
  },
  {
    step: '3',
    title: 'You review the drafts and tell us what to change.',
  },
  {
    step: '4',
    title: 'We schedule and post the finished content on your chosen platforms.',
  },
];

export const PACKAGES: PackagePlan[] = [
  {
    id: 'Starter',
    name: 'Starter',
    launchPrice: 149,
    regularPrice: 249,
    saveAmount: 100,
    discountLabel: '40% OFF',
    deliverables: [
      '6 short videos (up to 30 seconds each)',
      '3 carousel posts (5 to 7 slides each)',
      'Captions and hashtags',
      'Content delivered ready to post',
      '2 revisions per month included',
    ],
  },
  {
    id: 'Growth',
    name: 'Growth',
    launchPrice: 349,
    regularPrice: 635,
    saveAmount: 286,
    discountLabel: '45% OFF',
    popular: true,
    deliverables: [
      '12 short videos (up to 30 seconds each)',
      '6 carousel posts (5 to 7 slides each)',
      'Captions, hashtags, and hook text',
      'We post for you on Instagram, Facebook, TikTok, and YouTube Shorts',
      '4 revisions per month included',
      'Monthly posting calendar',
    ],
  },
  {
    id: 'Pro',
    name: 'Pro',
    launchPrice: 549,
    regularPrice: 1098,
    saveAmount: 549,
    discountLabel: '50% OFF',
    deliverables: [
      '16 short videos (up to 30 seconds each)',
      '8 carousel posts (5 to 7 slides each)',
      'Captions, hashtags, and hook text',
      'We post for you on Instagram, Facebook, TikTok, and YouTube Shorts',
      '6 revisions per month included',
      'Monthly posting calendar',
      'Monthly performance summary',
      'Priority delivery (within 3 business days)',
    ],
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: 'Fast turnaround',
    description:
      'Content is delivered within 5 business days after we receive your files. Pro delivery is within 3 business days.',
  },
  {
    title: 'Clear revisions',
    description: 'Revision limits are listed upfront, so there are no surprises.',
  },
  {
    title: 'No setup fee',
    description: 'You pay only the monthly package price.',
  },
];

export const OPTIONAL_ADDONS: AddOnItem[] = [
  {
    title: 'Extra revision',
    price: '$9 each',
  },
  {
    title: 'Extra short video or carousel post',
    price: '$9 each',
  },
  {
    title: 'Video between 31 and 60 seconds',
    price: '$9 each',
  },
  {
    title: 'Rush delivery (Starter and Growth, within 24 hours)',
    price: '$9 per order',
  },
  {
    title: 'Brand setup (logo, colors, and templates)',
    price: '$59 one time',
  },
];

export const HERO_REEL_SAMPLE: ReelSample = {
  id: 'reel-auto-detailing-hero',
  title: 'Auto Detailing Transformation',
  businessType: 'Auto Detailing · Sample Reel',
  durationSeconds: 14,
  videoSrc: '/assets/aistudio/Auto_Detailing_fdf450f5.m4v',
  imageSrc: '/src/assets/images/sample_reel_bakery_1795793567736.jpg',
  imageAlt: 'Auto detailing before-and-after short-form vertical reel preview',
  platforms: 'Instagram Reels · TikTok · YouTube Shorts',
  captionPreview:
    'Before-and-after detailing reel built from raw shop clips with clean callouts, pacing, and booking end-frame.',
  instagramHandle: 'local.autodetailing',
  instagramInitials: 'AD',
  instagramCaption: 'Full exterior decon, wheel detail & paint gloss refresh.',
  beats: [
    {
      timeLabel: '0:00 – 0:05',
      hookOverlay: 'Your car’s been through a lot. Let’s bring it back.',
      subline: 'Opening hook over water-beaded paintwork',
      zoomScale: 1,
      panX: 0,
      panY: 0,
    },
    {
      timeLabel: '0:05 – 0:10',
      hookOverlay: 'Deep clean, wheel detail, and interior precision.',
      subline: 'Fast-paced service breakdown cuts',
      zoomScale: 1,
      panX: 0,
      panY: 0,
    },
    {
      timeLabel: '0:10 – 0:14',
      hookOverlay: 'Looks new. Feels new. Book your detail.',
      subline: 'Clean reveal & local booking callout',
      zoomScale: 1,
      panX: 0,
      panY: 0,
    },
  ],
};

export const REEL_SAMPLES: ReelSample[] = [
  {
    id: 'reel-dog-grooming',
    title: 'Luxury Mobile Dog Grooming',
    businessType: 'Mobile Dog Grooming · Sample Reel',
    durationSeconds: 15,
    videoSrc: '/assets/aistudio/Mobile_Dog_Grooming_f896cc36.m4v',
    imageSrc: '/src/assets/images/sample_reel_bakery_1795793567736.jpg',
    imageAlt:
      'Mobile dog grooming van arriving at doorstep and groomer giving a golden retriever a gentle bath',
    platforms: 'Instagram Reels · TikTok · YouTube Shorts',
    instagramHandle: 'paws.mobilegrooming',
    instagramInitials: 'MG',
    instagramCaption:
      'Stress-free, one-on-one grooming right at your doorstep. Warm bath, gentle care & fresh coat.',
    captionPreview:
      'Gentle care right at your doorstep—no stressful salon cages. Built from raw van arrival and wash clips with clean captions and soft pacing.',
    beats: [
      {
        timeLabel: '0:00 – 0:05',
        hookOverlay: "They're family. Care comes first.",
        subline: 'Opening doorstep arrival and greeting hook',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
      {
        timeLabel: '0:05 – 0:10',
        hookOverlay: 'Patient. Professional. Gentle handling.',
        subline: 'Warm bath, brushing, and coat care sequence',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
      {
        timeLabel: '0:10 – 0:15',
        hookOverlay: 'Professional grooming at your doorstep.',
        subline: 'Luxury mobile dog grooming call-to-action',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
    ],
  },
  {
    id: 'reel-barber',
    title: 'Precision Fade Craft Breakdown',
    businessType: 'Barbershop · Sample Reel',
    durationSeconds: 15,
    videoSrc: '/assets/aistudio/Hair_cut_1a3f666a.m4v',
    imageSrc: '/src/assets/images/sample_reel_barber_1795793567553.jpg',
    imageAlt:
      'Barber welcoming a client, blending a precision taper fade, and revealing the finished haircut under warm shop lights',
    platforms: 'Instagram Reels · Facebook Reels · TikTok',
    instagramHandle: 'crown.barbershop',
    instagramInitials: 'CB',
    instagramCaption:
      'Your style, your signature. Precision fade, clean blend & booking CTA for open chairs.',
    captionPreview:
      'Showing the craft behind a clean fade keeps chairs booked mid-week. Edited from handheld chair-side clips with dynamic B-roll callouts.',
    beats: [
      {
        timeLabel: '0:00 – 0:05',
        hookOverlay: 'Your style. Your signature.',
        subline: 'Opening clipper-over-comb detail and warm client welcome',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
      {
        timeLabel: '0:05 – 0:10',
        hookOverlay: 'Precision fade & custom scissor texture.',
        subline: 'Split B-roll breakdown of blending technique',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
      {
        timeLabel: '0:10 – 0:15',
        hookOverlay: 'Ready for your next look? Book your chair today.',
        subline: 'Finished reveal & local booking call-to-action',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
    ],
  },
  {
    id: 'reel-deck-builder',
    title: 'Custom Composite Deck Transformation',
    businessType: 'Deck Builders · Sample Reel',
    durationSeconds: 15,
    videoSrc: '/assets/aistudio/Deck_Builders_36f467b3.m4v',
    imageSrc: '/src/assets/images/sample_carousel_kitchen_1795793568826.jpg',
    imageAlt:
      'Custom deck builder transforming a worn backyard patio into a modern composite deck with string lights and firepit',
    platforms: 'Instagram Reels · Facebook Reels · YouTube Shorts',
    instagramHandle: 'custom.deckbuilders',
    instagramInitials: 'DB',
    instagramCaption:
      'From worn boards to a space built to be enjoyed. Precision composite decking & custom railing.',
    captionPreview:
      'Backyard transformation highlight reel built from raw build-site clips and finished evening reveal footage with clear craftsmanship callouts.',
    beats: [
      {
        timeLabel: '0:00 – 0:05',
        hookOverlay: 'Your backyard deserves more.',
        subline: 'Before shot & builder precision composite deck installation',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
      {
        timeLabel: '0:05 – 0:10',
        hookOverlay: 'Built to be beautiful. Designed to be enjoyed.',
        subline: 'Warm string-lit evening reveal and homeowner enjoyment',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
      {
        timeLabel: '0:10 – 0:15',
        hookOverlay: 'Ready to transform your backyard? Get a free estimate.',
        subline: '5-star client handshake & local consultation CTA',
        zoomScale: 1,
        panX: 0,
        panY: 0,
      },
    ],
  },
];

export const HERO_CAROUSEL_SAMPLE: CarouselSample = {
  id: 'carousel-auto-detailing-hero',
  title: '5-Slide Auto Detailing Carousel',
  businessType: 'Auto Detailing · 4:5 Carousel',
  imageSrc: '/assets/carousel/slide_01.jpg',
  imageAlt: 'Your car deserves more than a wash — Premium Auto Detailing slide 1',
  platforms: 'Instagram · Facebook',
  captionPreview:
    'Five-slide Instagram and Facebook carousel walking car owners from initial hook to ceramic protection and booking.',
  slides: [
    {
      slideNumber: 1,
      kicker: 'Slide 01 / Hook',
      headline: 'Your car deserves more than a wash.',
      body: 'Experience the difference with professional detailing.',
      imageSrc: '/assets/carousel/slide_01.jpg',
      imageAlt: 'Slide 1: Your car deserves more than a wash — Premium Auto Detailing',
    },
    {
      slideNumber: 2,
      kicker: 'Slide 02 / Deep Clean',
      headline: 'Detail every inch.',
      body: 'Deep clean, safe and gentle, professional care.',
      imageSrc: '/assets/carousel/slide_02.jpg',
      imageAlt: 'Slide 2: Detail every inch — foam wash, wheel brush, microfiber care',
    },
    {
      slideNumber: 3,
      kicker: 'Slide 03 / Gloss',
      headline: 'Restore the showroom gloss.',
      body: 'Paint correction, scratch removal, mirror finish.',
      imageSrc: '/assets/carousel/slide_03.jpg',
      imageAlt: 'Slide 3: Restore the showroom gloss — machine polisher paint correction',
    },
    {
      slideNumber: 4,
      kicker: 'Slide 04 / Protection',
      headline: 'Protection that shines.',
      body: 'Long-lasting ceramic protection that repels water and blocks UV rays.',
      imageSrc: '/assets/carousel/slide_04.jpg',
      imageAlt: 'Slide 4: Protection that shines — hydrophobic ceramic water beading',
    },
    {
      slideNumber: 5,
      kicker: 'Slide 05 / Book Now',
      headline: 'Ready for the ultimate detail?',
      body: 'Book your appointment today.',
      imageSrc: '/assets/carousel/slide_05.jpg',
      imageAlt: 'Slide 5: Ready for the ultimate detail — Book now call to action',
    },
  ],
};

export const CAROUSEL_SAMPLES: CarouselSample[] = [
  {
    id: 'carousel-coffee',
    title: '5-Slide Specialty Coffee Guide',
    businessType: 'Café & Roastery · 4:5 Carousel',
    imageSrc: '/src/assets/images/sample_carousel_coffee_1795793568980.jpg',
    imageAlt: 'Ceramic cappuccino cup with latte art beside roasted coffee beans on dark slate',
    platforms: 'Instagram · Facebook',
    captionPreview:
      'Educational product highlight designed from two counter photos to showcase daily espresso craft.',
    slides: [
      {
        slideNumber: 1,
        kicker: 'Slide 01 / Hook',
        headline: 'Why your morning latte tastes smoother here.',
        body: 'Three roast and milk-texturing choices we make before 8 AM.',
      },
      {
        slideNumber: 2,
        kicker: 'Slide 02 / Sourcing',
        headline: 'Single-origin beans roasted weekly in small batches.',
        body: 'Fresh roast windows preserve sweetness without bitter char.',
      },
      {
        slideNumber: 3,
        kicker: 'Slide 03 / Calibration',
        headline: 'Dialed in every morning for humidity and temperature.',
        body: 'Our baristas pull test shots before the first customer walks in.',
      },
      {
        slideNumber: 4,
        kicker: 'Slide 04 / Texture',
        headline: 'Steamed to 140°F for naturally sweet microfoam.',
        body: 'Velvety texture without scalding the milk.',
      },
      {
        slideNumber: 5,
        kicker: 'Slide 05 / Visit',
        headline: 'Open daily from 7 AM — grab a bag of beans to take home.',
        body: 'Save this post or tag your coffee run partner.',
      },
    ],
  },
  {
    id: 'carousel-kitchen',
    title: '5-Slide Kitchen Remodel Showcase',
    businessType: 'Home Remodeling · 4:5 Carousel',
    imageSrc: '/src/assets/images/sample_carousel_kitchen_1795793568826.jpg',
    imageAlt: 'Remodeled kitchen with white oak cabinets, marble waterfall island, and brass fixtures',
    platforms: 'Instagram · Facebook',
    captionPreview:
      'Turning finished project photos into a structured walkthrough that explains materials, layout, and scope.',
    slides: [
      {
        slideNumber: 1,
        kicker: 'Slide 01 / Project Showcase',
        headline: 'Inside this white oak & honed marble kitchen remodel.',
        body: 'Swipe through the 4 material choices that transformed the space.',
      },
      {
        slideNumber: 2,
        kicker: 'Slide 02 / Cabinetry',
        headline: 'Rift-sawn white oak uppers to the ceiling.',
        body: 'Maximizes storage while keeping the room bright and warm.',
      },
      {
        slideNumber: 3,
        kicker: 'Slide 03 / Island',
        headline: 'Waterfall marble island built for prep and seating.',
        body: 'Durable overhang space for three counter stools.',
      },
      {
        slideNumber: 4,
        kicker: 'Slide 04 / Hardware & Light',
        headline: 'Brushed brass pendants paired with black steel doors.',
        body: 'Balanced contrast that ties kitchen and backyard light together.',
      },
      {
        slideNumber: 5,
        kicker: 'Slide 05 / Inquiry',
        headline: 'Planning a kitchen update this season?',
        body: 'Send us a message to schedule an estimate.',
      },
    ],
  },
];

export const SERVICE_TERMS_HIGHLIGHTS = [
  {
    title: 'Billing',
    detail: 'Monthly, paid in advance. No setup fee on any package.',
  },
  {
    title: 'Package scope',
    detail:
      'Only the videos and carousels listed for your plan are included. Extra posts are billed as extras.',
  },
  {
    title: 'Cancellation',
    detail:
      "Cancel any time with 30 days written notice. We complete your current month's work.",
  },
  {
    title: 'Your files',
    detail: 'You keep ownership of your original photos and videos at all times.',
  },
  {
    title: 'Portfolio',
    detail: 'We may show finished work in our portfolio. Tell us if you prefer it kept private.',
  },
  {
    title: 'Revisions',
    detail:
      'Included as listed in your package. A revision is one change to one video or one carousel.',
  },
  {
    title: 'Monthly reset',
    detail: 'Videos, carousels, and revisions reset each month. Unused items do not carry over.',
  },
  {
    title: 'Turnaround',
    detail:
      'Content is delivered within 5 business days after we receive your files. Pro delivery is within 3 business days.',
  },
  {
    title: 'What you provide',
    detail:
      'Weekly photos or raw phone videos, and access to your social accounts for posting. We recommend adding us as a manager or editor in Meta Business Suite and YouTube Studio, not sharing passwords.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do you post the content for me?',
    answer:
      'Yes. Once you review and approve your drafts, we schedule and publish them on the social platforms included in your plan—Instagram and Facebook on Starter, and Instagram, Facebook, TikTok, and YouTube Shorts on Growth and Pro.',
  },
  {
    question: 'Do I need to send raw videos?',
    answer:
      'No—photos only is no problem at the same package price. You can send weekly photos, raw phone videos, or a mix of both, and we turn them into short videos and carousels.',
  },
  {
    question: 'What if I need more changes?',
    answer:
      'Starter includes 3 revisions per month, Growth includes 5 revisions per month, and Pro includes 6 revisions per month. A revision is one change to one video or one carousel. Extra revisions are available for $9 each.',
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      "Yes. You can cancel any time with 30 days written notice, and we will complete your current month's work.",
  },
  {
    question: 'Do you ask for my social media passwords?',
    answer:
      'No. We recommend adding us as a manager or editor in Meta Business Suite and YouTube Studio rather than sharing passwords.',
  },
  {
    question: 'Is there a setup fee?',
    answer:
      'No. There is no setup fee on any monthly package—you pay only the monthly package price.',
  },
];

// Replace each entry with verified customer feedback and set `isVerified: true` once collected.
export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'testimonial-medspa',
    slotLabel: 'Demo Preview · 01',
    isVerified: false,
    quote:
      'Sending quick treatment room clips takes minutes, and our weekly facial Reels and skincare carousels stay consistent without hiring in-house.',
    customerLabel: 'Owner First & Last Initial',
    businessCategory: 'Beauty and Med Spa',
  },
  {
    id: 'testimonial-home-improvement',
    slotLabel: 'Demo Preview · 02',
    isVerified: false,
    quote:
      'Project walkthrough photos turn into clean before-and-after Reels and carousels that help local homeowners trust our crew before calling.',
    customerLabel: 'Owner First & Last Initial',
    businessCategory: 'Home Improvement',
  },
  {
    id: 'testimonial-auto-detailing',
    slotLabel: 'Demo Preview · 03',
    isVerified: false,
    quote:
      'Having foam wash videos and paint correction slides edited and posted every week lets us stay focused inside the bay.',
    customerLabel: 'Owner First & Last Initial',
    businessCategory: 'Auto Detailing',
  },
  {
    id: 'testimonial-landscaping',
    slotLabel: 'Demo Preview · 04',
    isVerified: false,
    quote:
      'Even phone clips from backyard builds turn into polished Shorts and carousels that show off patio and lawn work year-round.',
    customerLabel: 'Owner First & Last Initial',
    businessCategory: 'Landscaping',
  },
  {
    id: 'testimonial-fitness-studio',
    slotLabel: 'Demo Preview · 05',
    isVerified: false,
    quote:
      'Sharing class highlight clips and trainer photos once a week keeps our schedule visible on Reels without daily editing stress.',
    customerLabel: 'Owner First & Last Initial',
    businessCategory: 'Fitness Studio',
  },
  {
    id: 'testimonial-local-boutique',
    slotLabel: 'Demo Preview · 06',
    isVerified: false,
    quote:
      'New arrival racks become clean carousel posts and styled Reels every week while we help shoppers on the sales floor.',
    customerLabel: 'Owner First & Last Initial',
    businessCategory: 'Local Boutique',
  },
];
