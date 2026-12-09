export interface OutfitHotspot {
  id: string;
  item: string;
  brand?: string;
  details: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
}

export interface GalleryImage {
  id: string;
  title: string;
  category: string;
  src: string;
  previewSrc?: string;
  aspect: 'portrait' | 'landscape' | 'square';
  note?: string;
  outfit?: OutfitHotspot[];
}

export interface VideoAsset {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
  duration: string;
  aspect: '9/16' | '1/1';
}

export const CHAPTERS = [
  { id: 'awakening', num: '01', title: 'The Awakening' },
  { id: 'infinite-gallery', num: '02', title: 'The Infinite Gallery' },
  { id: 'red-dimension', num: '03', title: 'The Red Dimension' },
  { id: 'studio', num: '04', title: 'The Studio' },
  { id: 'landscape', num: '05', title: 'Beyond the Landscape' },
  { id: 'street-identity', num: '06', title: 'Street Identity' },
  { id: 'creator-universe', num: '07', title: 'The Creator Universe' },
  { id: 'commercial-vida', num: '08', title: 'Commercial Appearances' },
  { id: 'casting-dossier', num: '09', title: 'The Casting Dossier' },
  { id: 'final-frame', num: '10', title: 'The Final Frame' },
] as const;

export const HERO_PORTRAIT: GalleryImage = {
  id: 'hero-spotlight',
  title: 'Spotlight Portrait',
  category: 'The Awakening',
  src: '/images/hero/c6276364-6f5e-4574-b17c-c8b41fe7666f.webp',
  previewSrc: '/images/optimized/3d-previews/01-hero.webp',
  aspect: 'portrait',
};

export const INFINITE_GALLERY_ITEMS: GalleryImage[] = [
  HERO_PORTRAIT,
  {
    id: 'ed-520',
    title: 'Red Room Gaze',
    category: 'Editorial',
    src: '/images/editorial/DSC00520.JPG.jpeg',
    previewSrc: '/images/optimized/3d-previews/02-red-lead.webp',
    aspect: 'landscape',
  },
  {
    id: 'ed-524',
    title: 'White Light Contrast',
    category: 'Editorial',
    src: '/images/editorial/DSC00524.JPG.jpeg',
    previewSrc: '/images/optimized/3d-previews/03-red-white.webp',
    aspect: 'landscape',
  },
  {
    id: 'st-36105',
    title: 'Cyclorama Full Frame',
    category: 'Studio',
    src: '/images/optimized/studio/36105.webp',
    previewSrc: '/images/optimized/3d-previews/04-studio-full.webp',
    aspect: 'portrait',
  },
  {
    id: 'st-36147',
    title: 'Stool Study I',
    category: 'Studio',
    src: '/images/optimized/studio/36147.webp',
    previewSrc: '/images/optimized/3d-previews/05-studio-stool.webp',
    aspect: 'portrait',
  },
  {
    id: 'st-00120',
    title: 'Crimson Tie Study',
    category: 'Studio',
    src: '/images/optimized/studio/DSC00120.webp',
    previewSrc: '/images/optimized/3d-previews/06-studio-tie.webp',
    aspect: 'portrait',
  },
  {
    id: 'out-5835',
    title: 'Blindfold Study I',
    category: 'Outdoor',
    src: '/images/outdoor/IMG_5835.jpg',
    previewSrc: '/images/optimized/3d-previews/07-outdoor-blindfold.webp',
    aspect: 'portrait',
  },
  {
    id: 'out-5837',
    title: 'Rock Crevice',
    category: 'Outdoor',
    src: '/images/outdoor/IMG_5837.jpg',
    previewSrc: '/images/optimized/3d-previews/08-outdoor-rock.webp',
    aspect: 'portrait',
  },
  {
    id: 'life-6784',
    title: 'Red Leather Street',
    category: 'Street Identity',
    src: '/images/lifestyle/IMG_6784.jpg',
    previewSrc: '/images/optimized/3d-previews/09-street-red.webp',
    aspect: 'portrait',
  },
  {
    id: 'cr-plum',
    title: 'Plum Satin Portrait',
    category: 'Creator',
    src: '/images/creator/722934591_17901895998447546_879134099750570695_n.webp',
    previewSrc: '/images/optimized/3d-previews/10-creator-plum.webp',
    aspect: 'square',
  },
];

export const RED_DIMENSION_IMAGES: GalleryImage[] = [
  {
    id: 'red-520',
    title: 'The Red Dimension — Frame I',
    category: 'Editorial',
    src: '/images/editorial/DSC00520.JPG.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'red-513',
    title: 'The Red Dimension — Frame II',
    category: 'Editorial',
    src: '/images/editorial/DSC00513.JPG.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'red-517',
    title: 'The Red Dimension — Frame III',
    category: 'Editorial',
    src: '/images/editorial/DSC00517.JPG.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'red-524',
    title: 'White Light Contrast — Frame IV',
    category: 'Editorial',
    src: '/images/editorial/DSC00524.JPG.jpeg',
    aspect: 'landscape',
  },
];

export const STUDIO_IMAGES: GalleryImage[] = [
  { id: 'studio-36105', title: 'Look 01 — Full Silhouette', category: 'Studio', src: '/images/optimized/studio/36105.webp', aspect: 'portrait' },
  { id: 'studio-36111', title: 'Look 02 — Collar Line', category: 'Studio', src: '/images/optimized/studio/36111.webp', aspect: 'portrait' },
  { id: 'studio-36118', title: 'Look 03 — Kinetic Profile', category: 'Studio', src: '/images/optimized/studio/36118.webp', aspect: 'portrait' },
  { id: 'studio-36147', title: 'Look 04 — Stool Study I', category: 'Studio', src: '/images/optimized/studio/36147.webp', aspect: 'portrait' },
  { id: 'studio-36150', title: 'Look 05 — Stool Study II', category: 'Studio', src: '/images/optimized/studio/36150.webp', aspect: 'portrait' },
  { id: 'studio-00120', title: 'Look 06 — Crimson Tie Seated', category: 'Studio', src: '/images/optimized/studio/DSC00120.webp', aspect: 'portrait' },
  { id: 'studio-00128', title: 'Look 07 — Forward Lean', category: 'Studio', src: '/images/optimized/studio/DSC00128.webp', aspect: 'portrait' },
];

export const OUTDOOR_IMAGES: GalleryImage[] = [
  { id: 'out-5835', title: 'Stone & Gauze I', category: 'Outdoor', src: '/images/outdoor/IMG_5835.jpg', aspect: 'portrait' },
  { id: 'out-5837', title: 'Stone & Gauze II', category: 'Outdoor', src: '/images/outdoor/IMG_5837.jpg', aspect: 'portrait' },
  {
    id: 'out-pillars',
    title: 'Concrete Pillars',
    category: 'Outdoor',
    src: '/images/outdoor/WhatsApp Image 2026-12-09 at 10.15.18 AM.jpeg',
    aspect: 'landscape',
  },
  {
    id: 'out-902-2',
    title: 'Avenue Portrait I',
    category: 'Outdoor',
    src: '/images/optimized/outdoor/902585641_17925102303447546_5983758914301352070_n.webp',
    aspect: 'square',
  },
  {
    id: 'out-902-1',
    title: 'Avenue Portrait II',
    category: 'Outdoor',
    src: '/images/optimized/outdoor/902585547_17925102342447546_4185903339167130746_n.webp',
    aspect: 'square',
  },
  {
    id: 'out-902-3',
    title: 'Avenue Portrait III',
    category: 'Outdoor',
    src: '/images/optimized/outdoor/902585684_17925102312447546_2215418352929530188_n.webp',
    aspect: 'square',
  },
];

export const LIFESTYLE_IMAGES: GalleryImage[] = [
  { id: 'life-6784', title: 'Red Leather Street', category: 'Lifestyle', src: '/images/lifestyle/IMG_6784.jpg', aspect: 'portrait' },
  {
    id: 'life-572',
    title: 'Striped Polo',
    category: 'Lifestyle',
    src: '/images/optimized/lifestyle/572815164_17872881762447546_8565152357969653915_n.webp',
    aspect: 'portrait',
  },
  {
    id: 'life-573',
    title: 'Urban Frame II',
    category: 'Lifestyle',
    src: '/images/optimized/lifestyle/573613629_17872881735447546_2041968465803559897_n.webp',
    aspect: 'portrait',
  },
  {
    id: 'life-575',
    title: 'Urban Frame III',
    category: 'Lifestyle',
    src: '/images/optimized/lifestyle/575307682_17872881744447546_7247093657476524533_n.webp',
    aspect: 'portrait',
  },
  {
    id: 'life-567',
    title: 'Street Candid',
    category: 'Lifestyle',
    src: '/images/optimized/lifestyle/567288722_17871134265447546_958076926933133578_n.webp',
    aspect: 'portrait',
  },
];

export const CREATOR_IMAGES: GalleryImage[] = [
  {
    id: 'cr-main',
    title: 'Natural Curl Close-Up',
    category: 'Creator',
    src: '/images/creator/f7d2798f-386a-42b5-a77a-797eb6b83b83.webp',
    aspect: 'portrait',
  },
  {
    id: 'cr-plum-2',
    title: 'Plum Satin — Seated',
    category: 'Creator',
    src: '/images/creator/722934591_17901895998447546_879134099750570695_n.webp',
    aspect: 'square',
  },
  {
    id: 'cr-plum-1',
    title: 'Plum Satin — Profile',
    category: 'Creator',
    src: '/images/creator/721159527_17901896007447546_3931699196816190862_n.webp',
    aspect: 'square',
  },
  {
    id: 'cr-plum-3',
    title: 'Plum Satin — Stool',
    category: 'Creator',
    src: '/images/creator/722768820_17901895989447546_1862860710316550095_n.webp',
    aspect: 'square',
  },
  {
    id: 'cr-coast-3',
    title: 'Coastal Horizon I',
    category: 'Creator',
    src: '/images/optimized/creator/576525923_17873171388447546_4426809590950317094_n.webp',
    aspect: 'square',
  },
  {
    id: 'cr-coast-1',
    title: 'Coastal Horizon II',
    category: 'Creator',
    src: '/images/optimized/creator/565958954_17873171361447546_2876060533763954351_n.webp',
    aspect: 'square',
  },
  {
    id: 'cr-coast-2',
    title: 'Coastal Horizon III',
    category: 'Creator',
    src: '/images/optimized/creator/575993274_17873171379447546_4784075371197530706_n.webp',
    aspect: 'square',
  },
];

export const VOICE_VIDEOS: VideoAsset[] = [
  {
    id: 'voice-1',
    title: 'Hair Texture & Grooming Talk',
    subtitle: 'Speaking Reel I • Haircare & Styling',
    src: '/videos/voice/AQMwZD3FXw1v7tgSOlAqkMQRo4mC6ccxCGM6akB7JFGwsZt7h9S48wHTURVhTI6l0gD99DgCLQ1n3DwyzCpbD43CUM5RJu68xwTU1Ck.mp4',
    poster: '/images/optimized/video-thumbnails/voice__AQMwZD3FXw1v7tgS.webp',
    duration: '0:32',
    aspect: '9/16',
  },
  {
    id: 'voice-2',
    title: 'On-Set Personality & Presence',
    subtitle: 'Speaking Reel II • Studio Session',
    src: '/videos/voice/AQOrYKMe1c3qRtZmL0ruE8DOkeLAMoM2-I9gp5FrZgtRpFNgzPBhxluQRblk4T0jRMObB4B5KrRFE5ttUEWOqgEv2Axmo2aPeEXkKHU.mp4',
    poster: '/images/optimized/video-thumbnails/voice__AQOrYKMe1c3qRtZm.webp',
    duration: '0:22',
    aspect: '9/16',
  },
];

export const VISUAL_EDIT_VIDEOS: VideoAsset[] = [
  {
    id: 'edit-1',
    title: 'Blindfold & Ocean Cut',
    subtitle: 'Visual Experiment 01',
    src: '/videos/visual edits/AQOAlO56yLUGv5W7EWi90Hv_GCIgksWWsIW3YWZ6BkAePuHdERXf7ZD-7a3VyEFGJdDDW0kM3AtUP69GaJXuNfdK9xOW-Uh8vFjf-hY.mp4',
    poster: '/images/optimized/video-thumbnails/visual-edits__AQOAlO56yLUGv5W7.webp',
    duration: '0:21',
    aspect: '9/16',
  },
  {
    id: 'edit-2',
    title: 'Spotlight Transition',
    subtitle: 'Visual Experiment 02',
    src: '/videos/visual edits/AQOUUhwK2IrtDay7r82VYfojI4h2hlVp_6Zb-_UO2f_0CUeqvOTOlAaUG1NNCJnpNXZaXNbEBjFRDqdteapDEtHP1I2JU5V1dnxZ4Ko.mp4',
    poster: '/images/optimized/video-thumbnails/visual-edits__AQOUUhwK2IrtDay7.webp',
    duration: '0:11',
    aspect: '9/16',
  },
  {
    id: 'edit-3',
    title: 'Red Leather Motion Cut',
    subtitle: 'Visual Experiment 03',
    src: '/videos/visual edits/AQOXXbDdq_gAGIW9QN3lWEwxE-g030kC7U_UIxXFQJKP0Ld6-tlbGHcfOkAFcm0iWbRPb4RD_CLn-KIlzPRzsfsdSvP6v1UG7meWLsc.mp4',
    poster: '/images/optimized/video-thumbnails/visual-edits__AQOXXbDdq_gAGIW9.webp',
    duration: '0:13',
    aspect: '9/16',
  },
  {
    id: 'edit-4',
    title: 'Archway Street Reel',
    subtitle: 'Visual Experiment 04',
    src: '/videos/visual edits/AQMZ3KWSXAYw6a3GlDbIfQxPp8fhCt00p08SjyoxGAXZWgGNsSUmQWh0_TgNeJxyRBYKaQMGXKRvVLEIMy73gkJA-IcOeo73t3F9nlk.mp4',
    poster: '/images/optimized/video-thumbnails/visual-edits__AQMZ3KWSXAYw6a3G.webp',
    duration: '0:14',
    aspect: '9/16',
  },
];

export const VIDA_CAMPAIGN = {
  creditNote:
    'Appeared as a model in a VIDA commercial campaign alongside Sai Sudharsan, represented through AURAXFASHION.',
  excerptLabel: 'Commercial Excerpt (12s)',
  cover: {
    id: 'vida-cover',
    title: 'VIDA Campaign Collage I',
    category: 'Commercial — VIDA',
    src: '/images/commercial/vida/777165204_18088337867205934_4772079547171642137_n.webp',
    aspect: 'square' as const,
  },
  supporting: {
    id: 'vida-support',
    title: 'VIDA Campaign Collage II',
    category: 'Commercial — VIDA',
    src: '/images/commercial/vida/774970397_18088337876205934_3322947021599508096_n.webp',
    aspect: 'square' as const,
  },
  excerptVideo: {
    id: 'vida-clip',
    title: 'VIDA Commercial Excerpt',
    subtitle: '12s Campaign Excerpt • Silent Preview',
    src: '/videos/vida/AQMvfyogQyQ61lakzOPeEZUyfgs1U-nucdqWJ3zI9pkFth59id9Ks7eZ2D5S3en4zsXJCSZvDwvbOEe-M_Pw_MupsL8mpxnr2JCvIJ0.mp4',
    poster: '/images/optimized/video-thumbnails/vida__AQMvfyogQyQ61lak.webp',
    duration: '0:12',
    aspect: '1/1' as const,
  },
};

export interface DossierField {
  label: string;
  value: string;
  editable?: boolean;
}

export const CASTING_DOSSIER: {
  name: string;
  agency: string;
  categories: string[];
  fields: DossierField[];
} = {
  name: 'MARKANDEYAN',
  agency: 'AURAXFASHION',
  categories: ['Runway', 'Editorial', 'Commercial'],
  fields: [
    { label: 'Name', value: 'MARKANDEYAN' },
    { label: 'Agency', value: 'AURAXFASHION' },
    { label: 'Categories', value: 'Runway, Editorial, Commercial' },
    { label: 'Waist', value: '26 inches' },
    { label: 'Hips', value: '28 inches' },
    { label: 'Shoe Size', value: 'UK 7' },
    { label: 'Height', value: '5\'4"' },
    { label: 'Chest', value: '', editable: true },
    { label: 'Age', value: 'Editable', editable: true },
  ],
};

export const SOCIAL_AND_BOOKING = {
  instagramHandle: '@themarkandeyan',
  instagramUrl: 'https://instagram.com/themarkandeyan/',
  instagramPreview: '/images/optimized/social/instagram-profile-clean.webp',
  agencyName: 'AURAXFASHION',
  bookingEmail: 'markandeyan.model@gmail.com',
  phone: '8825857971',
  location: '',
};
