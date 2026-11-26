import React, { useState } from 'react';
import {
  Mail,
  Instagram,
  Sparkles,
  Flame,
  MapPin,
  Package,
  ArrowDownLeft,
  Check,
  Menu,
  X,
} from 'lucide-react';

type CategoryKey = 'all' | 'bowls' | 'plates' | 'decor';

interface CeramicProduct {
  id: string;
  name: string;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: string;
  clayNote: string;
  dimensions: string;
  price: number;
  image: string;
  imageClassName: string;
  alt: string;
}

const CONTACT_EMAIL = 'terracalma17@gmail.com';
const INSTAGRAM_URL =
  'https://www.instagram.com/terra_calma?dmpr=MTJ5cm9zbG9qZGtiMA%3D%3D&utm_source=qr';

const HERO_IMAGE = '/assets/aistudio/WhatsApp_Image_2026-11-25_at_17.17.42_d98ba85e.jpeg';
const MAKER_IMAGE = '/assets/aistudio/IMG_4998_75dd1669.jpeg';

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'כל הכלים' },
  { key: 'plates', label: 'צלחות ומגשים' },
  { key: 'bowls', label: 'קערות וצלוחיות' },
  { key: 'decor', label: 'פריטים דקורטיביים' },
];

const PRODUCTS: CeramicProduct[] = [
  {
    id: 'incense-holder-shelf',
    name: 'מעמד קטורת משויש',
    category: 'decor',
    categoryLabel: 'פריטים דקורטיביים',
    clayNote: 'גלזורה חומה משוישת וכדור מחזיק קטורת',
    dimensions: 'קוטר כ-14 ס״מ.',
    price: 95,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_17.12.23__1__5c1efde8.jpeg',
    imageClassName: 'object-cover object-[50%_55%]',
    alt: 'מעמד קטורת מקרמיקה בעבודת יד בגלזורה משוישת בגווני אדמה וחול על מדף עץ מואר.',
  },
  {
    id: 'turquoise-bowls-trio',
    name: 'שלישיית קעריות גלזורת ים',
    category: 'bowls',
    categoryLabel: 'קערות וצלוחיות',
    clayNote: 'סט של שלוש קעריות אורגניות, בגלזורה תכולה עמוקה',
    dimensions: 'קוטר כ-10–12 ס״מ כל קערית.',
    price: 150,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_17.13.25_8735105f.jpeg',
    imageClassName: 'object-contain bg-[#EAE6DC]',
    alt: 'שלוש קעריות קרמיקה בעבודת יד בגלזורה כחולה-ירקרקה עם שפה בהירה על בד פשתן.',
  },
  {
    id: 'oval-stone-platter',
    name: 'מגש הגשה אובלי — אבן וחול',
    category: 'plates',
    categoryLabel: 'צלחות ומגשים',
    clayNote: 'שיוש טבעי בגווני אבן, שמנת ופחם',
    dimensions: 'אורך כ-32 ס״מ · רוחב כ-20 ס״מ.',
    price: 160,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_17.12.23_7de5f5a6.jpeg',
    imageClassName: 'object-cover object-[50%_55%]',
    alt: 'מגש הגשה אובלי מקרמיקה בעבודת יד בגימור משויש בגווני חול, אבן וחום.',
  },
  {
    id: 'sculptural-wave-tray',
    name: 'כלי פיסולי גלי — תכלת ואדמה',
    category: 'decor',
    categoryLabel: 'פריטים דקורטיביים',
    clayNote: 'גלזורה אורגנית בגווני טורקיז, אפור ואדמה',
    dimensions: 'כ-22 ס״מ × 14 ס״מ · מתאים לתכשיטים או סבון.',
    price: 135,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_17.12.22_c0e809e8.jpeg',
    imageClassName: 'object-cover object-[50%_45%]',
    alt: 'כלי קרמיקה פיסולי גלי בעבודת יד בגלזורה מנוקדת בגווני תכלת, חום ואפור אבן.',
  },
  {
    id: 'challah-plate',
    name: 'צלחת חלה "שבת שלום"',
    category: 'plates',
    categoryLabel: 'צלחות ומגשים',
    clayNote: 'שמנת מנוקדת, בחריטת יד וגלזורה תכולה',
    dimensions: 'קוטר כ-30 ס״מ.',
    price: 180,
    image: '/assets/aistudio/IMG_4994_d1843c31.jpeg',
    imageClassName: 'object-cover object-[50%_62%]',
    alt: 'צלחת חלה מקרמיקה בעבודת יד עם כיתוב שבת שלום בגלזורה תכולה ואיורי דגים על מפת פשתן לבנה.',
  },
  {
    id: 'marbled-stone-plate',
    name: 'צלחת הגשה משוישת — אבן וחול',
    category: 'plates',
    categoryLabel: 'צלחות ומגשים',
    clayNote: 'שיוש טבעי בגווני אבן, שמנת ופחם',
    dimensions: 'קוטר כ-26 ס״מ.',
    price: 150,
    image: '/assets/aistudio/ef2f7370-47b5-4cd3-ac29-efa68049119a_124b4464.JPG',
    imageClassName: 'object-cover object-[56%_50%]',
    alt: 'צלחת הגשה עגולה מקרמיקה בעבודת יד עם שיוש טבעי בגווני אפור אבן, שמנת וחום עמוק.',
  },
  {
    id: 'oval-brown-platter',
    name: 'מגש הגשה אובלי חום',
    category: 'plates',
    categoryLabel: 'צלחות ומגשים',
    clayNote: 'גלזורה חומה, משוישת בגווני אדמה',
    dimensions: 'אורך כ-32 ס״מ · רוחב כ-20 ס״מ.',
    price: 160,
    image: '/assets/aistudio/5446aa1e-8f7c-49a0-b6ea-1797a4f9240b_ce40530d.JPG',
    imageClassName: 'object-cover object-[50%_55%]',
    alt: 'מגש הגשה אובלי מקרמיקה בעבודת יד בגלזורה חומה עשירה ומשוישת.',
  },
  {
    id: 'marbled-round-dish',
    name: 'צלוחית עגולה משוישת',
    category: 'bowls',
    categoryLabel: 'קערות וצלוחיות',
    clayNote: 'גווני אדמה וחול, עם שקעים בצדדים',
    dimensions: 'קוטר כ-14 ס״מ.',
    price: 85,
    image: '/assets/aistudio/7592d852-26b8-4108-8495-a2f31cb07b72_bdfb3c95.JPG',
    imageClassName: 'object-cover object-[50%_68%]',
    alt: 'צלוחית קרמיקה עגולה בעבודת יד בגלזורה חומה משוישת עם שני שקעים בשפה.',
  },
  {
    id: 'sculptural-candle-holders',
    name: 'זוג פמוטים פיסוליים',
    category: 'decor',
    categoryLabel: 'פריטים דקורטיביים',
    clayNote: 'גלזורת אבן מנוקדת ותכלת רך',
    dimensions: 'זוג פמוטים לנרות · בעבודת יד.',
    price: 145,
    image: '/assets/aistudio/72cceb0a-bf81-48f4-beed-03fd9c813788_4177f05a.JPG',
    imageClassName: 'object-cover object-[50%_28%]',
    alt: 'זוג פמוטי קרמיקה פיסוליים בעבודת יד בגלזורת אבן אפורה מנוקדת וגלזורה תכולה.',
  },
  {
    id: 'israel-wall-earth',
    name: 'תבליט קיר ארץ ישראל — אדמה ומרווה',
    category: 'decor',
    categoryLabel: 'פריטים דקורטיביים',
    clayNote: 'גלזורת מרווה, חמרה וכחול עדין',
    dimensions: 'גובה כ-26 ס״מ · כולל חור לתלייה.',
    price: 140,
    image: '/assets/aistudio/IMG_4998_75dd1669.jpeg',
    imageClassName: 'object-cover object-[50%_50%]',
    alt: 'יצירת קרמיקה לתלייה על הקיר בצורת מפת ארץ ישראל בגווני ירוק מרווה, חמרה וכחול.',
  },
  {
    id: 'israel-wall-speckled',
    name: 'תבליט קיר ארץ ישראל — מנוקד',
    category: 'decor',
    categoryLabel: 'פריטים דקורטיביים',
    clayNote: 'גלזורה בהירה, מנוקדת בעבודת יד',
    dimensions: 'גובה כ-26 ס״מ · כולל חור לתלייה.',
    price: 140,
    image: '/assets/aistudio/IMG_4995_061c4bec.jpeg',
    imageClassName: 'object-cover object-[50%_50%]',
    alt: 'יצירת קרמיקה לתלייה על הקיר בצורת מפת ארץ ישראל בגלזורה לבנה-תכולה מנוקדת.',
  },
  {
    id: 'ceramic-hamsa-wall',
    name: 'חמסה לקיר — חול ושמנת',
    category: 'decor',
    categoryLabel: 'פריטים דקורטיביים',
    clayNote: 'שיוש עדין בגווני שמנת, חול וחימר טבעי',
    dimensions: 'גובה כ-18 ס״מ · כולל חוט לתלייה.',
    price: 130,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_12.37.24_0b04363f.jpeg',
    imageClassName: 'object-cover object-[50%_48%]',
    alt: 'חמסה מקרמיקה בעבודת יד לתלייה על הקיר בגווני שמנת וחול משוישים עם חוט כותנה.',
  },
  {
    id: 'terracotta-serving-bowl',
    name: 'קערת הגשה — חמרה ואדמה',
    category: 'bowls',
    categoryLabel: 'קערות וצלוחיות',
    clayNote: 'שיוש טבעי בגווני חמרה חמה ושמנת',
    dimensions: 'קוטר כ-22 ס״מ.',
    price: 145,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_12.53.59_ff739cc0.jpeg',
    imageClassName: 'object-cover object-[50%_46%]',
    alt: 'קערת הגשה עגולה מקרמיקה בעבודת יד בגווני חמרה חמה ושיוש עדין על בד פשתן.',
  },
  {
    id: 'terracotta-bowls-duo',
    name: 'זוג קערות משוישות — חמרה ושמנת',
    category: 'bowls',
    categoryLabel: 'קערות וצלוחיות',
    clayNote: 'זוג קערות בגדלים משלימים, בגלזורת חמרה',
    dimensions: 'קוטר כ-14 ס״מ ו-18 ס״מ.',
    price: 165,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_12.53.47_c4b2b619.jpeg',
    imageClassName: 'object-cover object-[50%_50%]',
    alt: 'זוג קערות קרמיקה בעבודת יד בגווני חמרה משוישת ושמנת על בד פשתן.',
  },
  {
    id: 'charcoal-incense-holder',
    name: 'מעמד קטורת — אבן פחם',
    category: 'decor',
    categoryLabel: 'פריטים דקורטיביים',
    clayNote: 'חימר אבן כהה בגימור מט טבעי',
    dimensions: 'קוטר כ-14 ס״מ.',
    price: 95,
    image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_12.43.12_94d70b3a.jpeg',
    imageClassName: 'object-cover object-[50%_52%]',
    alt: 'מעמד קטורת מקרמיקה בעבודת יד בגוון אבן פחם מט על מדף עץ.',
  },
];

const CARE_ITEMS = [
  {
    icon: Sparkles,
    title: 'מתאים למדיח כלים',
    description: 'כל הכלים נשרפים בטמפרטורה גבוהה, עם גלזורות עמידות לשימוש בטוח ושטיפה במדיח. מומלץ לשטוף ידני.',
  },
  {
    icon: Flame,
    title: 'בטוח למיקרוגל',
    description: 'החימר והגלזורות נטולים מתכות, ומאפשרים חימום נוח ובטוח במיקרוגל.',
  },
  {
    icon: MapPin,
    title: 'איסוף עצמי מהסטודיו',
    description: 'ניתן להגיע לאיסוף עצמי, בתיאום מראש במייל.',
  },
  {
    icon: Package,
    title: 'משלוחים לכל הארץ',
    description: 'אריזה מוקפדת ומרופדת, השומרת על כל כלי עד להגעה בטוחה הביתה או לעסק.',
  },
];

function buildEmailLink(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function SafeCeramicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE9] via-[#EAE3D9] to-[#CBE3D3]/45 text-[#6D5C4E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          className="mb-2 opacity-70"
          aria-hidden="true"
        >
          <path d="M6 10c0 5 2.5 9 6 9s6-4 6-9H6Z" />
          <path d="M5 10h14" />
          <path d="M9 19h6" />
        </svg>
        <span className="font-heading text-sm font-normal text-[#2B2623]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [orderType, setOrderType] = useState('סט כלים לבית');
  const [orderNotes, setOrderNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<{
    name: string;
    contact: string;
    type: string;
    notes: string;
  } | null>(null);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  const handleInquirySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedContact = contactInfo.trim();
    const trimmedNotes = orderNotes.trim();

    if (!trimmedName || !trimmedContact || !trimmedNotes) {
      setFormError('אנא מלאו שם, פרטי התקשרות ותיאור קצר של ההזמנה הרצויה.');
      return;
    }

    setFormError('');
    setSubmittedInquiry({
      name: trimmedName,
      contact: trimmedContact,
      type: orderType,
      notes: trimmedNotes,
    });
  };

  const resetForm = () => {
    setSubmittedInquiry(null);
    setCustomerName('');
    setContactInfo('');
    setOrderType('סט כלים לבית');
    setOrderNotes('');
    setFormError('');
  };

  const inquiryEmailUrl = submittedInquiry
    ? buildEmailLink(
        `פנייה להזמנה אישית — ${submittedInquiry.type} (${submittedInquiry.name})`,
        `היי,\nשמי ${submittedInquiry.name} (${submittedInquiry.contact}).\nאשמח לברר לגבי ${submittedInquiry.type}:\n${submittedInquiry.notes}`
      )
    : buildEmailLink(
        'פנייה להזמנה אישית — Terra Calma',
        'היי, אשמח להתייעץ לגבי הזמנה אישית של כלי קרמיקה מ-Terra Calma.'
      );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2B2623]">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#E4DDD3] bg-[#FAF8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            dir="ltr"
            className="font-brand text-2xl sm:text-[28px] font-medium tracking-[0.04em] text-[#2B2623] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D5C4E]"
          >
            Terra Calma
          </a>

          {/* Zone 2: 4 Concise Single-Line Navigation Links */}
          <nav
            aria-label="ניווט ראשי"
            className="hidden md:flex items-center gap-7 text-sm font-normal text-[#5C534B]"
          >
            <a
              href="#collection"
              className="py-1 transition-colors duration-150 hover:text-[#2B2623] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              הכלים
            </a>
            <a
              href="#about"
              className="py-1 transition-colors duration-150 hover:text-[#2B2623] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              אודות
            </a>
            <a
              href="#care"
              className="py-1 transition-colors duration-150 hover:text-[#2B2623] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              שימוש ומשלוח
            </a>
            <a
              href="#custom-order"
              className="py-1 transition-colors duration-150 hover:text-[#2B2623] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              הזמנה אישית
            </a>
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildEmailLink(
                'פנייה מהאתר של Terra Calma',
                'היי, הגעתי מהאתר של Terra Calma ואשמח לשמוע על הכלים הזמינים.'
              )}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#CBE3D3] px-4 py-2 font-heading text-sm font-medium text-[#1C3426] transition-colors duration-150 hover:bg-[#BBD8C5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3426]"
            >
              <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>צרו קשר במייל</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'סגירת תפריט' : 'פתיחת תפריט'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4DDD3] text-[#2B2623] md:hidden focus-visible:outline-2 focus-visible:outline-[#6D5C4E]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="תפריט נייד"
            className="border-t border-[#E4DDD3] bg-[#FAF8F5] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { href: '#collection', label: 'הכלים' },
                { href: '#about', label: 'טרה קאלמה' },
                { href: '#care', label: 'שימוש ומשלוח' },
                { href: '#custom-order', label: 'הזמנה אישית' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-2 text-base text-[#2B2623] hover:bg-[#F3EFE9]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* 1. Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-4 text-sm text-[#6F675F]">
                כלי קרמיקה בעבודת יד
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                לבתים ולעסקים.
              </p>

              <h1
                className="font-heading text-4xl font-light leading-[1.18] tracking-tight text-[#2B2623] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                שקט שאפשר להחזיק בידיים.
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C534B] sm:text-lg">
                כלי אוכל ונוי למטבח ולבית בעבודת יד מחימר, שנוצרו מתוך מקום של נשימה, האטה וחיבור בין שקט בראש לרעש בידיים.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#2B2623] px-6 py-3 font-heading text-sm font-normal text-[#FAF8F5] transition-colors duration-150 hover:bg-[#3F3834] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B2623]"
                >
                  <span>לצפייה בכלים</span>
                  <ArrowDownLeft className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                </a>

                <a
                  href="#custom-order"
                  className="inline-flex min-h-[46px] items-center rounded-lg border border-[#D8CFC3] bg-[#F3EFE9]/70 px-5 py-3 font-heading text-sm font-normal text-[#2B2623] transition-colors duration-150 hover:bg-[#EBE4DA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D5C4E]"
                >
                  הזמנה בהתאמה אישית
                </a>
              </div>
            </div>

            {/* Atmospheric Hero Photography — full 3:4 portrait framing */}
            <div className="lg:col-span-6">
              <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#F3EFE9]">
                <SafeCeramicImage
                  src={HERO_IMAGE}
                  alt="מעמד קטורת מקרמיקה בעבודת יד בגלזורה משוישת על מדף עץ מואר."
                  fallbackTitle="Terra Calma — כלי קרמיקה בעבודת יד"
                  className="aspect-[3/4] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Product Gallery Section */}
        <section id="collection" className="border-t border-[#E4DDD3] bg-[#FAF8F5] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
              <div>
                <p className="text-sm text-[#6F675F]">קולקציית הסטודיו · מהדורות קטנות</p>
                <h2 className="mt-2 font-heading text-3xl font-normal tracking-tight text-[#2B2623] sm:text-4xl">
                  כלי אוכל ונוי{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10">זמינים להזמנה</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1 z-0 h-2.5 rounded-sm bg-[#CBE3D3]/75"
                    />
                  </span>
                </h2>
                <div className="mt-3 flex items-center gap-3" aria-hidden="true">
                  <span className="h-[1.5px] w-12 bg-[#6D5C4E]/55" />
                  <svg
                    width="16"
                    height="10"
                    viewBox="0 0 16 10"
                    fill="none"
                    className="text-[#6D5C4E]/75"
                  >
                    <path
                      d="M1 2.5C1 6.5 4 8.5 8 8.5C12 8.5 15 6.5 15 2.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="h-[1px] w-20 bg-[#E4DDD3]" />
                </div>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="סינון כלים לפי קטגוריה"
                className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E4DDD3] bg-[#F3EFE9] p-1.5"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.key;
                  return (
                    <button
                      key={category.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category.key)}
                      className={`min-h-[38px] rounded-lg px-3.5 py-1.5 font-heading text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1C3426] ${
                        isActive
                          ? 'bg-[#CBE3D3] font-medium text-[#1C3426]'
                          : 'text-[#5C534B] hover:bg-[#FAF8F5]/70 hover:text-[#2B2623]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product) => {
                const emailHref = buildEmailLink(
                  `הזמנת כלי: ${product.name}`,
                  `היי,\nאשמח להזמין את הכלי "${product.name}" (₪${product.price}) מהאתר של Terra Calma.`
                );
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#F3EFE9]/55 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="overflow-hidden bg-[#EFEAE2]">
                      <SafeCeramicImage
                        src={product.image}
                        alt={product.alt}
                        fallbackTitle={product.name}
                        className={`aspect-[10/11] w-full ${product.imageClassName} transition-transform duration-300 group-hover:scale-[1.02]`}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <p className="text-xs text-[#6F675F]">
                          <span>{product.categoryLabel}</span>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{product.clayNote}</span>
                        </p>

                        <div className="mt-2 flex items-baseline justify-between gap-4">
                          <h3 className="font-heading text-xl font-normal text-[#2B2623]">
                            {product.name}
                          </h3>
                          <span className="font-heading text-lg font-medium text-[#2B2623] tabular-nums whitespace-nowrap shrink-0">
                            ₪{product.price}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-[#6F675F]">{product.dimensions}</p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#E4DDD3]">
                        <a
                          href={emailHref}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#CBE3D3] px-4 py-2.5 font-heading text-sm font-medium text-[#1C3426] transition-colors duration-150 hover:bg-[#BBD8C5] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3426]"
                        >
                          <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <span>להזמנה במייל</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. About the Maker Section */}
        <section id="about" className="border-t border-[#E4DDD3] bg-[#F3EFE9] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              {/* Maker Portrait */}
              <div className="lg:col-span-5">
                <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl border border-[#E4DDD3] bg-[#FAF8F5] lg:max-w-none">
                  <SafeCeramicImage
                    src={MAKER_IMAGE}
                    alt="יצירת קרמיקה לתלייה על הקיר בצורת מפת ארץ ישראל בגווני מרווה ואדמה."
                    fallbackTitle="Terra Calma"
                    className="aspect-[3/4] w-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Story Column */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <h2
                  className="font-heading text-3xl font-light text-[#2B2623] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  טרה קאלמה
                </h2>

                <div className="mt-6 max-w-2xl space-y-4 text-lg leading-[1.8] text-[#2B2623]">
                  <p>
                    נולדה מתוך מסע של שיקום והחלמה שהחל בשנת 2023. העבודה בסטודיו וההתמסרות לחומר מביאה יצירות יחידות במינן שמביאות איתן שלווה, חום והשראה מהטבע.
                  </p>
                  <p>
                    הגוונים האורגניים והמרקמים המשתנים הופכים כל יצירה לאחת ויחידה. כל כלי ואובייקט מעוצב ונבנה בעבודת יד קפדנית, בקצב איטי ומודע שמכבד את החומר ואת הזמן.
                  </p>
                </div>

                <div className="mt-10 border-t border-[#DED5C8] pt-8">
                  <p className="font-heading text-xl font-light text-[#2B2623]">
                    100% עבודת יד.
                  </p>
                  <p className="mt-1 text-sm text-[#5C534B]">כל כלי יחיד ומיוחד במינו.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Important Care & Delivery Information */}
        <section id="care" className="border-t border-[#E4DDD3] bg-[#FAF8F5] py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm text-[#6F675F]">שימוש, תחזוקה ואספקה.</p>
              <h2 className="mt-2 font-heading text-3xl font-light text-[#2B2623]">
                מידע חשוב לפני ההזמנה.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CARE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#E4DDD3] bg-[#F3EFE9]/45 p-6"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#CBE3D3]/60 text-[#1C3426]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-medium text-[#2B2623]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C534B]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Custom Orders Form & Instagram */}
        <section id="custom-order" className="border-t border-[#E4DDD3] bg-[#F3EFE9] py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Info & Social Links */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-sm text-[#6F675F]">לבתים פרטיים, מסעדות ובתי קפה.</p>
                  <h2
                    className="mt-2 font-heading text-3xl font-light text-[#2B2623] sm:text-4xl"
                    style={{ textWrap: 'balance' }}
                  >
                    הזמנות אישיות ופרויקטים עסקיים.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#5C534B]">
                    חולמים על סט צלחות בצבעוניות מסוימת, מתנה אישית בעבודת יד, או כלים ממותגים לבית הקפה והמסעדה שלכם? השאירו פרטים, או שלחו הודעה, ונעצב יחד את הסדרה המתאימה לכם.
                  </p>
                </div>

                <div className="mt-8 space-y-4 border-t border-[#DED5C8] pt-8">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#DED5C8] bg-[#FAF8F5] px-5 py-3 text-[#2B2623] transition-colors duration-150 hover:border-[#C5B9A9] focus-visible:outline-2 focus-visible:outline-[#6D5C4E]"
                  >
                    <span className="flex items-center gap-3 font-heading text-sm font-medium">
                      <Instagram className="h-5 w-5 text-[#6D5C4E]" strokeWidth={1.6} aria-hidden="true" />
                      <span>עקבו אחרי הסטודיו באינסטגרם</span>
                    </span>
                    <span className="text-sm text-[#6F675F]" dir="ltr">
                      @terra_calma
                    </span>
                  </a>

                  <a
                    href={buildEmailLink(
                      'פנייה להזמנה אישית — Terra Calma',
                      'היי, אשמח לדבר על הזמנה מותאמת אישית מ-Terra Calma.'
                    )}
                    className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#DED5C8] bg-[#FAF8F5] px-5 py-3 text-[#2B2623] transition-colors duration-150 hover:border-[#C5B9A9] focus-visible:outline-2 focus-visible:outline-[#6D5C4E]"
                  >
                    <span className="flex items-center gap-3 font-heading text-sm font-medium">
                      <Mail className="h-5 w-5 text-[#1C3426]" strokeWidth={1.6} aria-hidden="true" />
                      <span>מייל ישיר לסטודיו</span>
                    </span>
                    <span className="text-sm text-[#6F675F]" dir="ltr">
                      {CONTACT_EMAIL}
                    </span>
                  </a>
                </div>
              </div>

              {/* Form Card */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-[#DED5C8] bg-[#FAF8F5] p-6 sm:p-8 lg:p-10">
                  {submittedInquiry ? (
                    <div className="py-6">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#CBE3D3] text-[#1C3426]">
                        <Check className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-heading text-2xl font-normal text-[#2B2623]">
                        הפרטים מוכנים לשליחה, {submittedInquiry.name}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-[#5C534B]">
                        כדי שנוכל להתחיל מיד בתיאום ההזמנה ({submittedInquiry.type}), לחצו על הכפתור מטה כדי לפתוח הודעת מייל עם כל הפרטים שמילאתם מוכנים לשליחה.
                      </p>

                      <div className="mt-6 rounded-xl border border-[#E4DDD3] bg-[#F3EFE9]/60 p-4 text-sm text-[#5C534B]">
                        <p>
                          <strong className="font-medium text-[#2B2623]">איש קשר:</strong>{' '}
                          {submittedInquiry.contact}
                        </p>
                        <p className="mt-1">
                          <strong className="font-medium text-[#2B2623]">תיאור הבקשה:</strong>{' '}
                          {submittedInquiry.notes}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <a
                          href={inquiryEmailUrl}
                          className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#CBE3D3] px-6 py-3 font-heading text-sm font-medium text-[#1C3426] transition-colors duration-150 hover:bg-[#BBD8C5] whitespace-nowrap shrink-0"
                        >
                          <Mail className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <span>שליחת ההודעה במייל</span>
                        </a>

                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex min-h-[46px] items-center rounded-lg border border-[#D8CFC3] px-5 py-3 font-heading text-sm text-[#5C534B] transition-colors duration-150 hover:bg-[#F3EFE9] hover:text-[#2B2623] whitespace-nowrap shrink-0"
                        >
                          עריכה או פנייה חדשה
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} noValidate className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="customer-name"
                            className="mb-1.5 block font-heading text-sm font-normal text-[#2B2623]"
                          >
                            שם מלא
                          </label>
                          <input
                            id="customer-name"
                            type="text"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="למשל: נועה כהן"
                            className="w-full rounded-lg border border-[#DED5C8] bg-white px-4 py-3 text-base text-[#2B2623] placeholder:text-[#9A9086] focus:border-[#6D5C4E] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-info"
                            className="mb-1.5 block font-heading text-sm font-normal text-[#2B2623]"
                          >
                            אימייל לחזרה
                          </label>
                          <input
                            id="contact-info"
                            type="email"
                            value={contactInfo}
                            onChange={(e) => setContactInfo(e.target.value)}
                            placeholder="name@example.com"
                            dir="ltr"
                            className="w-full rounded-lg border border-[#DED5C8] bg-white px-4 py-3 text-right text-base text-[#2B2623] placeholder:text-[#9A9086] focus:border-[#6D5C4E] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="order-type"
                          className="mb-1.5 block font-heading text-sm font-normal text-[#2B2623]"
                        >
                          סוג ההזמנה
                        </label>
                        <select
                          id="order-type"
                          value={orderType}
                          onChange={(e) => setOrderType(e.target.value)}
                          className="w-full rounded-lg border border-[#DED5C8] bg-white px-4 py-3 text-base text-[#2B2623] focus:border-[#6D5C4E] focus:outline-none"
                        >
                          <option value="סט כלים לבית">סט כלים לבית</option>
                          <option value="הזמנה עסקית למסעדה או בית קפה">
                            הזמנה עסקית למסעדה או בית קפה
                          </option>
                          <option value="מתנה אישית בעבודת יד">מתנה אישית בעבודת יד</option>
                          <option value="כלי בעיצוב ומידות מיוחדות">
                            כלי בעיצוב ומידות מיוחדות
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="order-notes"
                          className="mb-1.5 block font-heading text-sm font-normal text-[#2B2623]"
                        >
                          מה תרצו שניצור עבורכם?
                        </label>
                        <textarea
                          id="order-notes"
                          rows={4}
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          placeholder="ספרו לנו על סוג הכלים, כמויות משוערות, גוונים אהובים, או תאריך יעד..."
                          className="w-full rounded-lg border border-[#DED5C8] bg-white px-4 py-3 text-base text-[#2B2623] placeholder:text-[#9A9086] focus:border-[#6D5C4E] focus:outline-none"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-sm font-medium text-[#8C3D2B]">
                          {formError}
                        </p>
                      )}

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#CBE3D3] px-6 py-3 font-heading text-base font-medium text-[#1C3426] transition-colors duration-150 hover:bg-[#BBD8C5] sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3426]"
                        >
                          <span>הכנת פנייה להזמנה אישית</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E4DDD3] bg-[#FAF8F5] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p dir="ltr" className="inline-block font-brand text-2xl font-medium tracking-[0.04em] text-[#2B2623]">
              Terra Calma
            </p>
            <p className="mt-1 text-sm text-[#6F675F]">
              אדמה רגועה · כלי קרמיקה בעבודת יד.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#5C534B]">
            <a href="#collection" className="hover:text-[#2B2623] whitespace-nowrap">
              הכלים
            </a>
            <a href="#about" className="hover:text-[#2B2623] whitespace-nowrap">
              אודות
            </a>
            <a href="#care" className="hover:text-[#2B2623] whitespace-nowrap">
              מידע חשוב
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2B2623] whitespace-nowrap"
            >
              אינסטגרם
            </a>
            <a
              href={buildEmailLink(
                'פנייה מהאתר של Terra Calma',
                'היי, הגעתי מהאתר של Terra Calma.'
              )}
              className="hover:text-[#2B2623] whitespace-nowrap"
              dir="ltr"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
