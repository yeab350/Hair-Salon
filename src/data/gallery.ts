export type GalleryCategory = 'braids' | 'color' | 'cuts' | 'bridal' | 'treatments' | 'mens'

export interface GalleryItem {
  id: string
  src: string
  alt: string
  altAm: string
  category: GalleryCategory
  stylistId: string
  featured: boolean
  tags?: string[]
}

export const galleryCategories: { id: GalleryCategory; label: string; labelAm: string }[] = [
  { id: 'braids', label: 'Braids & Twists', labelAm: 'ብሬዲንግ እና ትዊስት' },
  { id: 'color', label: 'Color & Highlights', labelAm: 'ቀለም እና ሃይላይት' },
  { id: 'cuts', label: "Women's Cuts", labelAm: 'የሴቶች ቁረጣ' },
  { id: 'bridal', label: 'Bridal', labelAm: 'ሙሽሪት' },
  { id: 'treatments', label: 'Treatments', labelAm: 'ሕክምናዎች' },
  { id: 'mens', label: "Men's Grooming", labelAm: 'የወንዶች ደምብ' },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-001',
    src: 'https://images.unsplash.com/photo-1763048208932-cbe149724374?auto=format&fit=crop&w=800&q=80',
    alt: 'Salon braiding session in progress',
    altAm: 'በሳሎን ውስጥ የብሬዲንግ ሥራ',
    category: 'braids',
    stylistId: 'sty-001',
    featured: true,
    tags: ['braids', 'salon', 'protective'],
  },
  {
    id: 'gal-002',
    src: 'https://images.unsplash.com/photo-1788779413503-2f35218d2b65?auto=format&fit=crop&w=800&q=80',
    alt: 'Stylists working in our modern salon',
    altAm: 'በዘመናዊ ሳሎናችን ውስጥ የፀጉር አስጌጦች',
    category: 'color',
    stylistId: 'sty-002',
    featured: true,
    tags: ['salon', 'styling', 'team'],
  },
  {
    id: 'gal-003',
    src: 'https://images.unsplash.com/photo-1585556282289-d4d5a7967936?auto=format&fit=crop&w=800&q=80',
    alt: 'Ethiopian bridal hair & lace styling',
    altAm: 'የኢትዮጵያ የሙሽሪት ፀጉር ስታይሊንግ',
    category: 'bridal',
    stylistId: 'sty-002',
    featured: true,
    tags: ['bridal', 'ethiopian', 'elegant'],
  },
  {
    id: 'gal-004',
    src: 'https://images.unsplash.com/photo-1780514153358-f501ce9251b7?auto=format&fit=crop&w=800&q=80',
    alt: 'Precision box braids styling',
    altAm: 'ትክክለኛ ቦክስ ብሬዲንግ ስታይሊንግ',
    category: 'braids',
    stylistId: 'sty-001',
    featured: false,
    tags: ['box-braids', 'protective'],
  },
  {
    id: 'gal-005',
    src: 'https://images.unsplash.com/photo-1761931403671-d020a14928d9?auto=format&fit=crop&w=800&q=80',
    alt: 'Precision barber cut with scissors and comb',
    altAm: 'በመቀስ እና ማበጠሪያ የወንዶች ቁረጣ',
    category: 'mens',
    stylistId: 'sty-004',
    featured: true,
    tags: ['mens', 'fade', 'scissors'],
  },
  {
    id: 'gal-006',
    src: 'https://images.unsplash.com/photo-1652118856074-fae1150da58b?auto=format&fit=crop&w=800&q=80',
    alt: 'Defined natural curls & twist out',
    altAm: 'ተፈጥሯዊ ሉፕ እና ትዊስት አውት',
    category: 'cuts',
    stylistId: 'sty-003',
    featured: false,
    tags: ['natural', 'curls', 'habesha'],
  },
  {
    id: 'gal-007',
    src: 'https://images.unsplash.com/photo-1758887260983-c171388cf56f?auto=format&fit=crop&w=800&q=80',
    alt: 'Professional hair brushes, combs and salon tools',
    altAm: 'ፕሮፌሽናል የፀጉር ብሩሾች፣ ማበጠሪያዎች እና መሳሪያዎች',
    category: 'treatments',
    stylistId: 'sty-002',
    featured: false,
    tags: ['brushes', 'tools', 'salon'],
  },
  {
    id: 'gal-008',
    src: 'https://images.unsplash.com/photo-1780504542368-0c5be0c95f86?auto=format&fit=crop&w=800&q=80',
    alt: 'Detailed knotless braiding technique',
    altAm: 'ዝርዝር ኖቴሌስ ብሬዲንግ ቴክኒክ',
    category: 'braids',
    stylistId: 'sty-001',
    featured: false,
    tags: ['knotless', 'braids', 'detail'],
  },
  {
    id: 'gal-009',
    src: 'https://images.unsplash.com/photo-1702236240794-58dc4c6895e5?auto=format&fit=crop&w=800&q=80',
    alt: 'Relaxing salon cut and care experience',
    altAm: 'ዘና የሚያደርግ የሳሎን ቁረጣ እና እንክብካቤ',
    category: 'cuts',
    stylistId: 'sty-003',
    featured: false,
    tags: ['salon', 'cut', 'care'],
  },
  {
    id: 'gal-010',
    src: 'https://images.unsplash.com/photo-1630488971092-ebf24950529f?auto=format&fit=crop&w=800&q=80',
    alt: 'Radiant Ethiopian event & bridal look',
    altAm: 'ደማቅ የኢትዮጵያ የዝግጅት እና የሙሽሪት ቅርፅ',
    category: 'bridal',
    stylistId: 'sty-002',
    featured: false,
    tags: ['bridal', 'ethiopian', 'event'],
  },
  {
    id: 'gal-011',
    src: 'https://images.unsplash.com/photo-1646492856943-cede40951410?auto=format&fit=crop&w=800&q=80',
    alt: 'Neatly styled Ethiopian locs',
    altAm: 'ንፁህ የተሠራ የኢትዮጵያ ሎክስ',
    category: 'braids',
    stylistId: 'sty-003',
    featured: false,
    tags: ['locs', 'natural', 'habesha'],
  },
  {
    id: 'gal-012',
    src: 'https://images.unsplash.com/photo-1702236242829-a34c39814f31?auto=format&fit=crop&w=800&q=80',
    alt: 'Master stylist shaping and trimming',
    altAm: 'ዋና አስጌጥ የፀጉር ቅርፅ ሲሰጥ',
    category: 'cuts',
    stylistId: 'sty-001',
    featured: false,
    tags: ['styling', 'salon', 'trim'],
  },
]

export default galleryItems
