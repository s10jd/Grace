import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, ArrowRight, Instagram, Facebook, Twitter, ChevronRight, Star, Globe } from 'lucide-react';

// --- Types & Context ---
type Language = 'en' | 'ar' | 'ku';

interface Translations {
  nav: {
    collection: string;
    heritage: string;
    bespoke: string;
    journal: string;
    concierge: string;
  };
  hero: {
    tagline: string;
    title: string;
    precision: string;
    description: string;
    explore: string;
    story: string;
  };
  featured: {
    tagline: string;
    title: string;
    viewAll: string;
    orderNow: string;
  };
  order: {
    title: string;
    country: string;
    selectCountry: string;
    iraq: string;
    gulf: string;
    city: string;
    area: string;
    name: string;
    phone: string;
    continue: string;
  };
  heritage: {
    since: string;
    title: string;
    elegance: string;
    description: string;
    years: string;
    components: string;
    discover: string;
  };
  testimonials: {
    quote: string;
    author: string;
    role: string;
  };
  footer: {
    description: string;
    collections: string;
    experience: string;
    newsletter: string;
    newsletterDesc: string;
    join: string;
    rights: string;
  };
  watchNames: Record<number, string>;
}

const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: { collection: "Collection", heritage: "Heritage", bespoke: "Bespoke", journal: "Journal", concierge: "Concierge" },
    hero: { tagline: "Crafted for Eternity", title: "The Art of", precision: "Precision.", description: "Discover the Grase collection. A symphony of Swiss engineering and timeless aesthetic, designed for those who value every second.", explore: "Explore Collection", story: "Our Story" },
    featured: { tagline: "The Curated Series", title: "Featured Collection", viewAll: "View All Pieces", orderNow: "Order Now" },
    order: { title: "Complete Your Order", country: "Country", selectCountry: "Select Country", iraq: "Iraq", gulf: "Gulf Countries", city: "City", area: "Area", name: "Full Name", phone: "Phone Number", continue: "Continue to WhatsApp" },
    heritage: { since: "Since 1924", title: "A Legacy of", elegance: "Timeless Elegance", description: "For over a century, Grase has been at the forefront of horological innovation. Every component is meticulously hand-finished in our Geneva workshop, ensuring that each timepiece is not just a tool for telling time, but a masterpiece of engineering.", years: "Years of Mastery", components: "Unique Components", discover: "Discover Our Heritage" },
    testimonials: { quote: "\"A Grase watch is more than an accessory; it's a statement of intent. The attention to detail in the Golden Meridian is simply unparalleled in modern watchmaking.\"", author: "Julian Vane", role: "Collector & Connoisseur" },
    footer: { description: "Defining the future of luxury horology through precision engineering and timeless design.", collections: "Collections", experience: "Experience", newsletter: "Newsletter", newsletterDesc: "Join our inner circle for exclusive previews and horological insights.", join: "Join", rights: "© 2026 GRASE HOROLOGY. ALL RIGHTS RESERVED." },
    watchNames: {
      1: "The Heritage Chrono",
      2: "Midnight Obsidian",
      3: "Golden Meridian",
      4: "Azure Voyager",
      5: "The Quranic Collection"
    }
  },
  ar: {
    nav: { collection: "المجموعة", heritage: "التراث", bespoke: "التفصيل", journal: "المجلة", concierge: "الكونسيرج" },
    hero: { tagline: "صُنعت للأبدية", title: "فن", precision: "الدقة.", description: "اكتشف مجموعة جريس. سيمفونية من الهندسة السويسرية والجمال الخالد، مصممة لأولئك الذين يقدرون كل ثانية.", explore: "استكشف المجموعة", story: "قصتنا" },
    featured: { tagline: "السلسلة المختارة", title: "المجموعة المميزة", viewAll: "عرض جميع القطع", orderNow: "اطلب الآن" },
    order: { title: "إكمال الطلب", country: "الدولة", selectCountry: "اختر الدولة", iraq: "العراق", gulf: "دول الخليج", city: "المدينة", area: "المنطقة", name: "الاسم الكامل", phone: "رقم الهاتف", continue: "الاستمرار إلى واتساب" },
    heritage: { since: "منذ عام 1924", title: "إرث من", elegance: "الأناقة الخالدة", description: "لأكثر من قرن، كانت جريس في طليعة ابتكارات الساعات. يتم تشطيب كل مكون يدويًا بدقة في ورشتنا بجنيف، مما يضمن أن كل ساعة ليست مجرد أداة لمعرفة الوقت، بل هي تحفة هندسية.", years: "سنوات من الإتقان", components: "مكونات فريدة", discover: "اكتشف تراثنا" },
    testimonials: { quote: "\"ساعة جريس هي أكثر من مجرد إكسسوار؛ إنها بيان للنوايا. الاهتمام بالتفاصيل في 'جولدن ميريديان' لا يضاهى ببساطة في صناعة الساعات الحديثة.\"", author: "جوليان فاين", role: "جامع ساعات وخبير" },
    footer: { description: "تحديد مستقبل صناعة الساعات الفاخرة من خلال الهندسة الدقيقة والتصميم الخالد.", collections: "المجموعات", experience: "التجربة", newsletter: "النشرة الإخبارية", newsletterDesc: "انضم إلى دائرتنا الداخلية للحصول على معاينات حصرية ورؤى حول الساعات.", join: "انضمام", rights: "© 2026 جريس للساعات. جميع الحقوق محفوظة." },
    watchNames: {
      1: "هيريتيج كرونو",
      2: "ميدنايت أوبسيديان",
      3: "جولدن ميريديان",
      4: "أزور فوياجر",
      5: "المجموعة القرآنية"
    }
  },
  ku: {
    nav: { collection: "کۆمەڵە", heritage: "کەلەپوور", bespoke: "تایبەت", journal: "گۆڤار", concierge: "خزمەتگوزاری" },
    hero: { tagline: "بۆ هەتاهەتایە دروستکراوە", title: "هونەری", precision: "وردکاری.", description: "کۆمەڵەی گریس بدۆزەرەوە. سیمفۆنیایەک لە ئەندازیاری سویسری و جوانی هەمیشەیی، دیزاین کراوە بۆ ئەوانەی قەدری هەموو چرکەیەک دەزانن.", explore: "کۆمەڵە بگەڕێ", story: "چیرۆکی ئێمە" },
    featured: { tagline: "زنجیرەی هەڵبژێردراو", title: "کۆمەڵەی دیار", viewAll: "هەموو پارچەکان ببینە", orderNow: "ئێستا داوا بکە" },
    order: { title: "تەواوکردنی داواکاری", country: "وڵات", selectCountry: "وڵات هەڵبژێرە", iraq: "عێراق", gulf: "وڵاتانی کەنداو", city: "شار", area: "ناوچە", name: "ناوی تەواو", phone: "ژمارەی مۆبایل", continue: "بەردەوام بوون بۆ واتساپ" },
    heritage: { since: "لە ساڵی ١٩٢٤ەوە", title: "کەلەپوورێک لە", elegance: "جوانی هەمیشەیی", description: "بۆ زیاتر لە سەدەیەک، گریس لە پێشەنگی داهێنانەکانی کاتژمێر بووە. هەموو پارچەیەک بە وردی لە وۆرکشۆپی جنێڤمان بە دەست تەواو دەکرێت، دڵنیایی دەدات کە هەر کاتژمێرێک تەنها ئامرازێک نییە بۆ زانینی کات، بەڵکو شاکارێکی ئەندازیارییە.", years: "ساڵانی شارەزایی", components: "پارچەی بێوێنە", discover: "کەلەپوورمان بدۆزەرەوە" },
    testimonials: { quote: "\"کاتژمێرێکی گریس زیاترە لە تەنها ئێکسسواراتێک؛ ئەوە بەیاننامەیەکە. گرنگیدان بە وردەکارییەکان لە 'گۆڵدن مێریدیان' بە سادەیی بێ وێنەیە لە کاتژمێرسازی مۆدێرندا.\"", author: "جولیان ڤاین", role: "کۆکەرەوە و شارەزا" },
    footer: { description: "دیاریکردنی داهاتووی کاتژمێرسازی لوکس لە ڕێگەی ئەندازیاری ورد و دیزاینی هەمیشەیی.", collections: "کۆمەڵەکان", experience: "ئەزموون", newsletter: "نامەی هەواڵ", newsletterDesc: "ببە بە ئەندامی بازنەی ناوەوەمان بۆ بینینی تایبەت و زانیاری دەربارەی کاتژمێر.", join: "بەشداربە", rights: "© ٢٠٢٦ کاتژمێرەکانی گریس. هەموو مافەکان پارێزراون." },
    watchNames: {
      1: "هێریتێج کرۆنۆ",
      2: "میدنایت ئۆبسیدیان",
      3: "گۆڵدن مێریدیان",
      4: "ئەزوور ڤۆیاجەر",
      5: "کۆمەڵەی قورئانی"
    }
  }
};

const LanguageContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: Translations;
  isRTL: boolean;
  openOrderModal: (watch: any) => void;
}>({
  lang: 'en',
  setLang: () => {},
  t: TRANSLATIONS.en,
  isRTL: false,
  openOrderModal: () => {}
});

const useLang = () => useContext(LanguageContext);

// --- Data ---
const WATCHES = [
  {
    id: 1,
    name: "The Heritage Chrono",
    price: "$2,450",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    category: "Classic"
  },
  {
    id: 2,
    name: "Midnight Obsidian",
    price: "$3,100",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800",
    category: "Modern"
  },
  {
    id: 3,
    name: "Golden Meridian",
    price: "$4,800",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800",
    category: "Luxury"
  },
  {
    id: 4,
    name: "Azure Voyager",
    price: "$1,950",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800",
    category: "Sport"
  },
  {
    id: 5,
    name: "The Quranic Collection",
    price: "$5,200",
    image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ad5?auto=format&fit=crop&q=80&w=800",
    category: "Special Edition"
  }
];

// --- Components ---
const OrderModal = ({ watch, isOpen, onClose }: { watch: any, isOpen: boolean, onClose: () => void }) => {
  const { t, isRTL } = useLang();
  const [formData, setFormData] = useState({
    country: '',
    city: '',
    area: '',
    name: '',
    phone: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        country: '',
        city: '',
        area: '',
        name: '',
        phone: ''
      });
    }
  }, [isOpen]);

  if (!watch && isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const watchName = t.watchNames[watch.id];
    const message = `*GRASE Order Request*%0A%0A` +
      `*Watch:* ${watchName}%0A` +
      `*Price:* ${watch.price}%0A%0A` +
      `*Customer Details:*%0A` +
      `- Name: ${formData.name}%0A` +
      `- Phone: ${formData.phone}%0A` +
      `- Country: ${formData.country}%0A` +
      `- City: ${formData.city}%0A` +
      `- Area: ${formData.area}`;
    
    window.open(`https://wa.me/9647838953228?text=${message}`, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-luxury-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-cream w-full max-w-lg relative z-10 p-10 shadow-2xl border border-luxury-gold/20"
          >
            <button onClick={onClose} className={`absolute top-6 ${isRTL ? 'left-6' : 'right-6'} opacity-40 hover:opacity-100 transition-opacity`}>
              <X size={24} />
            </button>
            
            <h2 className="text-3xl font-serif text-luxury-black mb-2">{t.order.title}</h2>
            <p className="text-sm opacity-60 mb-8">{t.watchNames[watch.id]} — {watch.price}</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">{t.order.country}</label>
                  <select 
                    required
                    className="w-full bg-transparent border-b border-luxury-brown/20 py-2 text-sm outline-none focus:border-luxury-gold transition-colors"
                    value={formData.country}
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                  >
                    <option value="">{t.order.selectCountry}</option>
                    <option value="Iraq">{t.order.iraq}</option>
                    <option value="Gulf">{t.order.gulf}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">{t.order.city}</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-transparent border-b border-luxury-brown/20 py-2 text-sm outline-none focus:border-luxury-gold transition-colors"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">{t.order.area}</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-transparent border-b border-luxury-brown/20 py-2 text-sm outline-none focus:border-luxury-gold transition-colors"
                  value={formData.area}
                  onChange={(e) => setFormData({...formData, area: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">{t.order.name}</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-transparent border-b border-luxury-brown/20 py-2 text-sm outline-none focus:border-luxury-gold transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-50">{t.order.phone}</label>
                <input 
                  required
                  type="tel" 
                  className="w-full bg-transparent border-b border-luxury-brown/20 py-2 text-sm outline-none focus:border-luxury-gold transition-colors"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-luxury-black text-cream text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-luxury-brown transition-all duration-300 mt-4"
              >
                {t.order.continue}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Navbar = () => {
  const { lang, setLang, t, isRTL } = useLang();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-cream/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-semibold">
          <a href="#collection" className="hover:text-luxury-gold transition-colors">{t.nav.collection}</a>
          <a href="#heritage" className="hover:text-luxury-gold transition-colors">{t.nav.heritage}</a>
          <a href="#heritage" className="hover:text-luxury-gold transition-colors">{t.nav.bespoke}</a>
        </div>

        <div className="text-3xl font-serif tracking-[0.3em] text-luxury-black font-bold">
          <a href="#home">GRASE</a>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-semibold">
            <a href="#footer" className="hover:text-luxury-gold transition-colors">{t.nav.journal}</a>
            <a href="#footer" className="hover:text-luxury-gold transition-colors">{t.nav.concierge}</a>
          </div>
          
          {/* Language Switcher */}
          <div className="relative">
            <button 
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold hover:text-luxury-gold transition-colors"
            >
              <Globe size={16} strokeWidth={1.5} />
              {lang}
            </button>
            <AnimatePresence>
              {isLangMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute top-full mt-4 bg-white shadow-xl border border-luxury-brown/10 p-4 min-w-[120px] ${isRTL ? 'left-0' : 'right-0'}`}
                >
                  <div className="flex flex-col gap-3">
                    <button onClick={() => { setLang('en'); setIsLangMenuOpen(false); }} className={`text-xs uppercase tracking-widest text-left ${lang === 'en' ? 'text-luxury-gold font-bold' : 'opacity-60'}`}>English</button>
                    <button onClick={() => { setLang('ar'); setIsLangMenuOpen(false); }} className={`text-xs uppercase tracking-widest text-left ${lang === 'ar' ? 'text-luxury-gold font-bold' : 'opacity-60'}`}>العربية</button>
                    <button onClick={() => { setLang('ku'); setIsLangMenuOpen(false); }} className={`text-xs uppercase tracking-widest text-left ${lang === 'ku' ? 'text-luxury-gold font-bold' : 'opacity-60'}`}>کوردی</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button className="relative p-2">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-luxury-gold rounded-full"></span>
          </button>
          <a 
            href="https://www.instagram.com/grase.iq?igsh=MTBkMDdyY3l4dTB4Yg==" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 hover:text-luxury-gold transition-colors"
          >
            <Instagram size={20} strokeWidth={1.5} />
          </a>
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: isRTL ? '-100%' : '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRTL ? '-100%' : '100%' }}
            className="fixed inset-0 bg-cream z-[60] flex flex-col p-12"
          >
            <button className="self-end mb-12" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className={`flex flex-col gap-8 text-4xl font-serif ${!isRTL ? 'italic' : ''}`}>
              <a href="#collection" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.collection}</a>
              <a href="#heritage" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.heritage}</a>
              <a href="#heritage" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.bespoke}</a>
              <a href="#footer" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.journal}</a>
              <a href="#footer" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.concierge}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { t, isRTL, openOrderModal } = useLang();
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Watch Background" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/0 via-cream/50 to-cream"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-bold mb-6 block">{t.hero.tagline}</span>
          <h1 className="text-7xl md:text-9xl font-serif leading-[0.9] text-luxury-black mb-8">
            {t.hero.title} <br />
            <span className={!isRTL ? 'italic' : ''}>{t.hero.precision}</span>
          </h1>
          <p className="text-lg max-w-md mb-10 leading-relaxed opacity-80">
            {t.hero.description}
          </p>
          <div className="flex flex-wrap gap-6">
            <button 
              onClick={() => openOrderModal(WATCHES[0])}
              className="px-10 py-5 bg-luxury-black text-cream text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-brown transition-all duration-300"
            >
              {t.featured.orderNow}
            </button>
            <button className="px-10 py-5 border border-luxury-brown/20 text-luxury-brown text-xs uppercase tracking-[0.2em] font-bold hover:border-luxury-gold transition-all duration-300 flex items-center gap-3">
              {t.hero.story} <ArrowRight size={14} className={isRTL ? 'rotate-180' : ''} />
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="aspect-[4/5] w-full max-w-md mx-auto relative">
             <div className={`absolute inset-0 border border-luxury-gold/30 rounded-full ${isRTL ? '-translate-x-4' : 'translate-x-4'} translate-y-4`}></div>
             <img 
               src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=1000" 
               alt="Featured Watch" 
               className="w-full h-full object-cover rounded-full shadow-2xl relative z-10"
               referrerPolicy="no-referrer"
             />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeaturedCollection = () => {
  const { t, isRTL, openOrderModal } = useLang();
  return (
    <section id="collection" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-bold mb-4 block underline underline-offset-8">{t.featured.tagline}</span>
            <h2 className="text-5xl md:text-6xl font-serif text-luxury-black">{t.featured.title}</h2>
          </div>
          <a href="#" className="text-xs uppercase tracking-[0.2em] font-bold border-b border-luxury-black pb-2 hover:text-luxury-gold hover:border-luxury-gold transition-all">
            {t.featured.viewAll}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {WATCHES.map((watch, index) => (
            <motion.div 
              key={watch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 relative bg-cream">
                <img 
                  src={watch.image} 
                  alt={watch.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} bg-white/80 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest font-bold`}>
                  {watch.category}
                </div>
                <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button 
                     onClick={(e) => { e.stopPropagation(); openOrderModal(watch); }}
                     className="bg-cream text-luxury-black px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-luxury-gold hover:text-white transition-colors"
                   >
                     {t.featured.orderNow}
                   </button>
                </div>
              </div>
              <h3 className="text-xl font-serif text-luxury-black mb-2">{t.watchNames[watch.id]}</h3>
              <div className="flex justify-between items-center">
                <p className="text-luxury-gold font-bold tracking-widest text-sm">{watch.price}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); openOrderModal(watch); }}
                  className="text-[10px] uppercase tracking-widest font-bold border-b border-luxury-black pb-1 hover:text-luxury-gold hover:border-luxury-gold transition-all"
                >
                  {t.featured.orderNow}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HeritageSection = () => {
  const { t, isRTL } = useLang();
  return (
    <section id="heritage" className="py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="aspect-square relative z-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1508685096489-7aac29145fe0?auto=format&fit=crop&q=80&w=1000" 
              alt="Watchmaking Craft" 
              className="w-full h-full object-cover rounded-2xl shadow-xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className={`absolute -bottom-12 ${isRTL ? '-left-12' : '-right-12'} w-64 h-64 border-2 border-luxury-gold/20 rounded-full hidden md:block`}></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-bold mb-6 block">{t.heritage.since}</span>
          <h2 className="text-5xl md:text-6xl font-serif text-luxury-black mb-8 leading-tight">
            {t.heritage.title} <br />
            <span className={!isRTL ? 'italic' : ''}>{t.heritage.elegance}</span>
          </h2>
          <p className="text-lg leading-relaxed opacity-80 mb-10">
            {t.heritage.description}
          </p>
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <p className="text-3xl font-serif text-luxury-black mb-1">100+</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold">{t.heritage.years}</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-luxury-black mb-1">240</p>
              <p className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold">{t.heritage.components}</p>
            </div>
          </div>
          <button className="px-10 py-5 bg-luxury-black text-cream text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-brown transition-all duration-300">
            {t.heritage.discover}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const { t, isRTL } = useLang();
  return (
    <section className="py-32 bg-luxury-black text-cream">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex justify-center gap-1 mb-10">
          {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="#c5a059" color="#c5a059" />)}
        </div>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className={`text-3xl md:text-4xl font-serif leading-relaxed mb-12 ${!isRTL ? 'italic' : ''}`}
        >
          {t.testimonials.quote}
        </motion.p>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-luxury-gold/20 mb-4 overflow-hidden">
             <img src="https://i.pravatar.cc/150?u=grase1" alt="User" referrerPolicy="no-referrer" />
          </div>
          <p className="text-xs uppercase tracking-[0.3em] font-bold">{t.testimonials.author}</p>
          <p className="text-[10px] uppercase tracking-widest opacity-50 mt-1">{t.testimonials.role}</p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const { t } = useLang();
  return (
    <footer id="footer" className="bg-cream pt-32 pb-12 border-t border-luxury-brown/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif tracking-[0.3em] text-luxury-black font-bold mb-8">GRASE</h3>
            <p className="text-sm leading-relaxed opacity-70 mb-8">
              {t.footer.description}
            </p>
            <div className="flex gap-6">
              <a 
                href="https://www.instagram.com/grase.iq?igsh=MTBkMDdyY3l4dTB4Yg==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-luxury-gold cursor-pointer transition-colors"
              >
                <Instagram size={20} />
              </a>
              <Facebook size={20} className="hover:text-luxury-gold cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-luxury-gold cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-luxury-black mb-8">{t.footer.collections}</h4>
            <ul className="flex flex-col gap-4 text-sm opacity-70">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">The Heritage Series</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Modern Minimalist</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Grand Complications</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Limited Editions</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Quranic Collection</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-luxury-black mb-8">{t.footer.experience}</h4>
            <ul className="flex flex-col gap-4 text-sm opacity-70">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Book a Viewing</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Service & Care</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Bespoke Studio</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Store Locator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-luxury-black mb-8">{t.footer.newsletter}</h4>
            <p className="text-sm opacity-70 mb-6">{t.footer.newsletterDesc}</p>
            <div className="flex border-b border-luxury-black pb-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-luxury-brown/40"
              />
              <button className="text-xs uppercase tracking-widest font-bold">{t.footer.join}</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-luxury-brown/10 gap-6">
          <p className="text-[10px] uppercase tracking-widest opacity-50">{t.footer.rights}</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-50">
            <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-luxury-gold transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedWatch, setSelectedWatch] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const isRTL = lang === 'ar' || lang === 'ku';

  const openOrderModal = (watch: any) => {
    setSelectedWatch(watch);
    setIsModalOpen(true);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang], isRTL, openOrderModal }}>
      <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
        <Navbar />
        <Hero />
        <FeaturedCollection />
        <HeritageSection />
        <Testimonials />
        <Footer />
        <OrderModal 
          watch={selectedWatch} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </LanguageContext.Provider>
  );
}
