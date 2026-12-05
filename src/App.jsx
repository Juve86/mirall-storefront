import React, { useState, useEffect, useCallback } from 'react';
import { 
  ShoppingBag, 
  X, 
  Plus, 
  Minus, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft,
  Play, 
  Pause,
  Volume2,
  VolumeX
} from 'lucide-react';
import {
  shopifyService,
  INITIAL_PRODUCTS,
  SAMPLE_FRAGRANCE_OPTIONS,
  SELECT_SAMPLE_LABEL,
  NO_SAMPLE_VALUE,
  buildSampleAttributes,
  extractSampleFromAttributes
} from './services/shopify';
import './App.css';
import { OurStory } from './pages/OurStory';
import { CustomerImpressions } from './components/CustomerImpressions';

import { 
  TRANSLATIONS, 
  getTranslatedDescription, 
  getTranslatedNotesData, 
  getTranslatedHighlights,
  DISCOVERY_SET_DETAILS 
} from './translations';

const PAGE_ROUTES = {
  home: '/',
  'our-story': '/our-story',
  about: '/our-story',
  store: '/store',
  general: '/general',
  contact: '/contact',
  privacy: '/privacy',
  feminine: '/feminine',
  masculine: '/masculine'
};

const SITE_ORIGIN = 'https://www.mirallperfums.com';
const DEFAULT_SITE_TITLE =
  'MIRALL Perfumes | Official Site — Luxury Balearic Fragrances';
const DEFAULT_META_DESCRIPTION =
  'MIRALL Perfumes — High-concentration 25% Aigua de Perfum fragrances crafted in California and inspired by the sun-drenched stone, coves, and slow living of the Balearic Islands.';

const getScentDisplayName = (title = '') => {
  const match = title.match(/^(?:No|NO|Nº)\s*\d+\s*[-–—:]?\s*(.*)$/i);
  return (match ? match[1] : title).trim();
};

const isStagingHostname = (hostname = '') => {
  const normalized = hostname.trim().toLowerCase();
  return normalized.endsWith('.pages.dev') || normalized.endsWith('.myshopify.com');
};

const getProductHandleFromPath = (path) => {
  const cleanPath = (path || (typeof window !== 'undefined' ? window.location.pathname : '/')).replace(/\/+$/, '');
  const match = cleanPath.match(/^\/product\/([^/]+)$/i);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]).toLowerCase();
  } catch {
    return match[1].toLowerCase();
  }
};

const getPageFromPath = (path) => {
  const cleanPath = (path || (typeof window !== 'undefined' ? window.location.pathname : '/')).replace(/\/$/, '').toLowerCase();
  if (cleanPath === '/our-story' || cleanPath === '/about') return 'our-story';
  if (cleanPath === '/store') return 'store';
  if (cleanPath === '/general') return 'general';
  if (cleanPath === '/contact') return 'contact';
  if (cleanPath === '/privacy') return 'privacy';
  if (cleanPath === '/feminine') return 'feminine';
  if (cleanPath === '/masculine') return 'masculine';
  return 'home';
};

// SafeImage wrapper to fallback to curated images if local images are not uploaded yet
const SafeImage = ({ src, fallback, alt, className, ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    if (!hasError && fallback) {
      setImgSrc(fallback);
      setHasError(true);
    }
  };

  return <img src={imgSrc} onError={handleError} alt={alt} className={className} {...props} />;
};

const getFirstSentence = (text) => {
  if (!text) return '';
  const sentences = text.split('. ');
  if (sentences.length > 0) {
    let first = sentences[0];
    if (!first.endsWith('.') && text.includes('. ')) {
      first += '.';
    }
    return first;
  }
  return text;
};

const formatNoteText = (text) => {
  if (!text) return '';
  return text
    .split('·')
    .map((segment) =>
      segment
        .trim()
        .split(/\s+/)
        .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1) : ''))
        .join(' ')
    )
    .join(' · ');
};

const ALL_CATALOG_ORDER_IDS = [
  'mirall-prod-1',
  'mirall-prod-2',
  'mirall-prod-3',
  'mirall-prod-4',
  'mirall-prod-5',
  'mirall-prod-6',
  'mirall-prod-7',
  'mirall-prod-8',
  'mirall-prod-9',
  'mirall-prod-10',
  'mirall-prod-12',
  'mirall-prod-11'
];

const BEST_SELLERS_PRODUCT_IDS = [
  'mirall-prod-1',
  'mirall-prod-6',
  'mirall-prod-10',
  'mirall-prod-3',
  'mirall-prod-2',
  'mirall-prod-9',
  'mirall-prod-7',
  'mirall-prod-4',
  'mirall-prod-8',
  'mirall-prod-5'
];

// EUR display is hidden until international currencies are set up in Shopify Markets.
// Checkout charges in USD, so showing converted euro prices would mislead customers.
const SHOW_EUR_OPTION = false;

const FEMININE_PRODUCT_IDS = [
  'mirall-prod-6',
  'mirall-prod-7',
  'mirall-prod-8',
  'mirall-prod-9',
  'mirall-prod-10',
  'mirall-prod-11'
];

const MASCULINE_PRODUCT_IDS = [
  'mirall-prod-1',
  'mirall-prod-2',
  'mirall-prod-3',
  'mirall-prod-4',
  'mirall-prod-5',
  'mirall-prod-12'
];

const HERO_SLIDES = [
  {
    id: 'hero-1',
    src: '/images/banner_1.jpg',
    mobileSrc: '/images/banner_mobile_1.webp',
    fallback: '/images/hero.jpg',
    alt: 'MIRALL Balearic Editorial Banner 1'
  },
  {
    id: 'hero-2',
    src: '/images/banner_2.jpg',
    mobileSrc: '/images/banner_mobile_2.webp',
    fallback: '/images/banner 2.jpg',
    alt: 'MIRALL Balearic Editorial Banner 2'
  },
  {
    id: 'hero-3',
    src: '/images/banner_3.jpg',
    mobileSrc: '/images/banner_mobile_3.webp',
    fallback: '/images/banner 3.jpg',
    alt: 'MIRALL Balearic Editorial Banner 3'
  },
  {
    id: 'hero-4',
    src: '/images/banner_4.jpg',
    mobileSrc: '/images/banner_mobile_4.webp',
    fallback: '/images/banner 4.jpg',
    alt: 'MIRALL Balearic Editorial Banner 4'
  }
];

const SOUNDSCAPE_CHAPTERS = [
  { id: 'c1', title: 'I. MATÍ', sub: 'Dawn Light', time: 0 },
  { id: 'c2', title: 'II. MIGDIA', sub: 'Sun-Baked Pines', time: 515 },
  { id: 'c3', title: 'III. CAPVESPRE', sub: 'Terracotta Dusk', time: 1095 },
  { id: 'c4', title: 'IV. NIT', sub: 'Balearic Nightfall', time: 1720 }
];

const HEADER_WAVEFORM_HEIGHTS = [
  55, 78, 40, 52, 90, 60, 35, 45, 50, 65, 80, 48, 55, 68, 100, 92,
  85, 78, 88, 52, 42, 60, 38, 50, 65, 92, 70, 45, 58, 32, 72, 85,
  48, 62, 94, 60, 40, 76, 52, 68, 88, 45, 58, 82, 70, 50, 64, 40,
  55, 30, 45
];

// Fragrance names remain strictly in original Balearic Catalan
const renderProductTitle = (title) => {
  if (!title) return '';
  const match = title.match(/^(?:No|NO|Nº)\s*(\d+)\s*[-–—:]?\s*(.*)$/i);
  if (match) {
    const num = match[1];
    const name = match[2];
    return (
      <>
        <span className="fragrance-no-prefix">N<span className="fragrance-no-o">o</span></span> {num} - {name.toUpperCase()}
      </>
    );
  }
  return title.toUpperCase();
};

const isFragranceProduct = (product) => {
  if (!product) return false;
  return product.id?.startsWith('mirall-prod-') && !['mirall-prod-11', 'mirall-prod-12'].includes(product.id);
};

const isNuvolDolcProduct = isFragranceProduct;

const getFallbackImages = (productId) => {
  const fallbackMap = {
    'mirall-prod-1': ['/images/no_1_dolc_fosc.jpg', '/images/no_1_dolc_fosc_hover.jpg'],
    'mirall-prod-2': ['/images/no_2_llevant.jpg', '/images/no_2_llevant_hover.jpg', '/images/no_2_llevant_2.jpg'],
    'mirall-prod-3': ['/images/no_3_oratge.jpg', '/images/no_3_oratge_hover.jpg', '/images/no_3_oratge_2.jpg'],
    'mirall-prod-4': ['/images/no_4_caliu.jpg', '/images/no_4_caliu_hover.jpg'],
    'mirall-prod-5': ['/images/no_5_fum_negre.jpg', '/images/no_5_fum_negre_hover.jpg', '/images/no_5_fum_negre_2.jpg'],
    'mirall-prod-6': ['/images/no_6_nuvol_dolc_1.jpg', '/images/no_6_nuvol_dolc_3.jpg', '/images/no_6_nuvol_dolc_2.jpg'],
    'mirall-prod-7': ['/images/no_7_vainilla_ombrivola.jpg', '/images/no_7_vainilla_ombrivola_hover.jpg'],
    'mirall-prod-8': ['/images/no_8_cirera_fosca.jpg', '/images/no_8_cirera_fosca_hover.jpg'],
    'mirall-prod-9': ['/images/no_9_calo.jpg', '/images/no_9_calo_d_en_real_hover.jpg'],
    'mirall-prod-10': ['/images/no_10_flor_de_nit.jpg', '/images/no_10_flor_de_nit_hover.jpg', '/images/no_10_flor_de_nit_2.jpg'],
    'mirall-prod-11': ['/images/discovery_set.jpg'],
    'mirall-prod-12': ['/images/discovery_set.jpg']
  };
  return fallbackMap[productId] || ['/images/no_4_caliu.jpg'];
};

const getFallbackImage = (productId, index = 0) => {
  const images = getFallbackImages(productId);
  return images[index] || images[0];
};

const getProductSlides = (product) => {
  if (!product) return [];
  if (product.images && product.images.length > 0) {
    return product.images;
  }
  const fallbacks = getFallbackImages(product.id);
  return fallbacks.map((url, i) => ({
    url,
    altText: `${product.title} view ${i + 1}`
  }));
};

const getProductIntensity = (productId) => {
  const intensityMap = {
    'mirall-prod-1': 4,
    'mirall-prod-2': 3,
    'mirall-prod-3': 4,
    'mirall-prod-4': 4,
    'mirall-prod-5': 5,
    'mirall-prod-6': 3,
    'mirall-prod-7': 4,
    'mirall-prod-8': 4,
    'mirall-prod-9': 3,
    'mirall-prod-10': 4
  };
  return intensityMap[productId] || 3;
};

const getTwoLineNotes = (product, lang = 'ENG') => {
  if (!product) return ['', ''];
  if (product.id === 'mirall-prod-11') {
    return [lang === 'CAT' ? 'MOSTRES DE No 06–10' : lang === 'ESP' ? 'MUESTRAS DE No 06–10' : lang === 'FRA' ? 'ÉCHANTILLONS DE No 06–10' : 'SAMPLES OF No 06–10'];
  }
  if (product.id === 'mirall-prod-12') {
    return [lang === 'CAT' ? 'MOSTRES DE No 01-05' : lang === 'ESP' ? 'MUESTRAS DE No 01-05' : lang === 'FRA' ? 'ÉCHANTILLONS DE No 01-05' : 'SAMPLES OF No 01-05'];
  }
  const data = getTranslatedNotesData(product.id, lang);
  if (data && data.lines) return data.lines;
  if (data) {
    return [data.top || '', [data.heart, data.base].filter(Boolean).join(' · ')];
  }
  return [
    product.notes?.top || '',
    [product.notes?.heart, product.notes?.base].filter(Boolean).join(' · ')
  ];
};

const CollectionCarousel = ({ 
  items, 
  onSelectProduct, 
  onAddToCart, 
  selectedLanguage, 
  getDisplayPrice, 
  getFallbackImage 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.ENG;

  if (!items || items.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  const currentProduct = items[currentIndex];
  if (!currentProduct) return null;

  const isDiscoverySet = currentProduct.id === 'mirall-prod-11' || currentProduct.id === 'mirall-prod-12';
  const mainImg = currentProduct.images?.[0]?.url || '';
  const hoverImg = currentProduct.images?.[1]?.url || mainImg;
  const fallbackMain = getFallbackImage(currentProduct.id, 0);
  const fallbackHover = getFallbackImage(currentProduct.id, 1);

  return (
    <div 
      className="collection-carousel-container"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="carousel-stage">
        {/* Previous Navigation Arrow */}
        <button 
          type="button"
          className="carousel-arrow-btn carousel-prev-btn" 
          onClick={handlePrev}
          aria-label="Previous fragrance"
          title="Previous fragrance"
        >
          <ChevronLeft size={28} strokeWidth={1.2} />
        </button>

        {/* Carousel Slide Card */}
        <div className="carousel-card-viewport">
          <div 
            key={currentProduct.id} 
            className="product-card carousel-product-card mobile-active-card animate-fade-in"
            onClick={() => onSelectProduct(currentProduct)}
          >
            <div className="product-card-image-wrapper">
              {isDiscoverySet && (
                <div className="carousel-set-badge">
                  <span>{t.setFiveByTwoBadge}</span>
                </div>
              )}
              <SafeImage 
                src={mainImg} 
                fallback={fallbackMain} 
                alt={currentProduct.title} 
                className="product-card-image" 
              />
              <SafeImage 
                src={hoverImg} 
                fallback={fallbackHover} 
                alt={`${currentProduct.title} secondary`} 
                className="product-card-hover-image" 
              />
              <button 
                className="quick-add-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(currentProduct, currentProduct.variants[0] || null, 1);
                }}
                aria-label={`Add ${currentProduct.title} to cart`}
                title="Add to cart"
              >
                <span className="quick-add-text">
                  {t.addToCart}
                </span>
                <span className="quick-add-icon">
                  <ShoppingBag size={13} strokeWidth={1.2} />
                </span>
              </button>
            </div>
            
            <div className="product-card-details">
              <div className="product-card-header-row">
                <h3 className="product-card-title">
                  {renderProductTitle(currentProduct.title)}
                </h3>
                <p className="product-card-price">
                  {getDisplayPrice(parseFloat(currentProduct.priceRange?.minVariantPrice?.amount || 118))}
                </p>
              </div>
              {!isDiscoverySet && (
                <p className="product-card-type-size">
                  {'AIGUA DE PERFUM \u00A0\u00A0\u00A0\u00A0\u00A0 30ml.'}
                </p>
              )}
              <p className={isDiscoverySet ? "product-card-type-size" : "product-card-notes"}>
                {getTwoLineNotes(currentProduct, selectedLanguage).filter(Boolean).join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Next Navigation Arrow */}
        <button 
          type="button"
          className="carousel-arrow-btn carousel-next-btn" 
          onClick={handleNext}
          aria-label="Next fragrance"
          title="Next fragrance"
        >
          <ChevronRight size={28} strokeWidth={1.2} />
        </button>
      </div>

      {/* Pagination Controls */}
      <div className="carousel-controls-bottom">
        <div className="carousel-dots-list">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`carousel-dot-btn ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slide ${idx + 1}: ${item.title}`}
              title={item.title}
            />
          ))}
        </div>
        <div className="carousel-counter-text">
          <span>{String(currentIndex + 1).padStart(2, '0')}</span>
          <span className="carousel-counter-sep">/</span>
          <span>{String(items.length).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [currentPage, setCurrentPage] = useState(() => getPageFromPath(typeof window !== 'undefined' ? window.location.pathname : '/'));

  const navigateToPage = useCallback((pageName) => {
    setCurrentPage(pageName);
    setSelectedProduct(null);
    const targetPath = PAGE_ROUTES[pageName] || '/';
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({ page: pageName }, '', targetPath);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const productHandle = getProductHandleFromPath(path);
      if (productHandle) {
        const matched = productsRef.current.find(
          (p) => (p.handle || '').toLowerCase() === productHandle
        );
        if (matched && openProductDetailsRef.current) {
          openProductDetailsRef.current(matched, { updateUrl: false });
          return;
        }
      }
      const page = getPageFromPath(path);
      setCurrentPage(page);
      setSelectedProduct(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const updateFavicon = (e) => {
      const isDark = e.matches;
      const defaultIcon = document.getElementById('favicon-default');
      if (defaultIcon) {
        defaultIcon.href = isDark ? '/favicon-dark.png?v=8' : '/favicon-light.png?v=8';
      }
    };
    updateFavicon(mediaQuery);
    mediaQuery.addEventListener('change', updateFavicon);
    return () => mediaQuery.removeEventListener('change', updateFavicon);
  }, []);

  const [products, setProducts] = useState(() => INITIAL_PRODUCTS);
  const productsRef = React.useRef(INITIAL_PRODUCTS);
  const openProductDetailsRef = React.useRef(null);
  const [cart, setCart] = useState([]);
  const [shopifyCheckoutUrl, setShopifyCheckoutUrl] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(() => {
    if (typeof window === 'undefined') return null;
    const initialHandle = getProductHandleFromPath(window.location.pathname);
    if (!initialHandle) return null;
    return (
      INITIAL_PRODUCTS.find((p) => (p.handle || '').toLowerCase() === initialHandle) ||
      null
    );
  });

  useEffect(() => {
    productsRef.current = products;
  }, [products]);

  const closeProductDetails = useCallback(() => {
    setSelectedProduct(null);
    if (typeof window !== 'undefined' && getProductHandleFromPath(window.location.pathname)) {
      const returnPath = PAGE_ROUTES[currentPage] || '/';
      window.history.pushState({ page: currentPage }, '', returnPath);
    }
  }, [currentPage]);

  // Prevent staging/preview hostnames (*.pages.dev, *.myshopify.com) from competing in search
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (!isStagingHostname(window.location.hostname)) return;

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');
  }, []);

  useEffect(() => {
    const pageTitles = {
      home: DEFAULT_SITE_TITLE,
      general: 'General Information — MIRALL Perfumes',
      privacy: 'Privacy Policy — MIRALL Perfumes',
      contact: 'Contact — MIRALL Perfumes',
      store: 'Store — MIRALL Perfumes',
      'our-story': 'Our Story — MIRALL Perfumes',
      about: 'Our Story — MIRALL Perfumes',
      feminine: 'Feminine Collection — MIRALL Perfumes | Aigua de Perfum',
      masculine: 'Masculine Collection — MIRALL Perfumes | Aigua de Perfum'
    };

    if (selectedProduct && selectedProduct.title) {
      const scentName = getScentDisplayName(selectedProduct.title);
      document.title = `${scentName} — MIRALL Perfumes | Aigua de Perfum`;
    } else {
      document.title = pageTitles[currentPage] || DEFAULT_SITE_TITLE;
    }

    if (typeof document !== 'undefined') {
      const canonicalPath = selectedProduct?.handle
        ? `/product/${selectedProduct.handle}`
        : (PAGE_ROUTES[currentPage] || '/');
      const canonicalHref = `${SITE_ORIGIN}${canonicalPath}`;

      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalHref);

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          selectedProduct?.description ? selectedProduct.description : DEFAULT_META_DESCRIPTION
        );
      }
    }
  }, [currentPage, selectedProduct]);
  const isModalDiscoverySet = selectedProduct && (selectedProduct.id === 'mirall-prod-11' || selectedProduct.id === 'mirall-prod-12');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(() => selectedProduct?.variants?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSample, setSelectedSample] = useState('');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioExpanded, setAudioExpanded] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(2305.515);
  const [audioMuted, setAudioMuted] = useState(false);
  const [hoverSeekTime, setHoverSeekTime] = useState(null);
  const [hoverSeekPercent, setHoverSeekPercent] = useState(0);
  const audioRef = React.useRef(null);
  const pendingSeekRef = React.useRef(null);
  const isScrubbingAudioRef = React.useRef(false);
  const [musicPromptIndex, setMusicPromptIndex] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('ENG');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [activeAccordion, setActiveAccordion] = useState({
    inspiration: false,
    olfactoryNotes: false,
    customerImpressions: false
  });
  const [expandedNotes, setExpandedNotes] = useState({});
  const [activeCatalogTab, setActiveCatalogTab] = useState(null);
  const [scrollProgress, setScrollProgress] = useState({ current: 1, total: 3 });
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const catalogScrollRef = React.useRef(null);

  useEffect(() => {
    if (currentPage !== 'home') return;
    const interval = setInterval(() => {
      setHeroSlideIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [currentPage]);

  const toggleNoteExpanded = (noteId) => {
    setExpandedNotes(prev => ({
      ...prev,
      [noteId]: !prev[noteId]
    }));
  };

  const getProductFamilyLabel = (product, lang) => {
    if (!product) return '';
    const isCaliu = product.id === 'mirall-prod-4';
    const isLlevant = product.id === 'mirall-prod-2';
    
    if (isLlevant) {
      if (lang === 'CAT') return 'Cítrica i fresca';
      if (lang === 'ESP') return 'Cítrica y fresca';
      if (lang === 'FRA') return 'Citrique et frais';
      return 'Citrus & Fresh';
    }
    
    const isDolcFosc = product.id === 'mirall-prod-1';
    if (isDolcFosc) {
      if (lang === 'CAT') return 'Àmbar i espècia';
      if (lang === 'ESP') return 'Ámbar y especias';
      if (lang === 'FRA') return 'Ambre et épice';
      return 'Amber & Spice';
    }
    
    const isOratge = product.id === 'mirall-prod-3';
    if (isOratge) {
      if (lang === 'CAT') return 'Cuir i fresca';
      if (lang === 'ESP') return 'Cuero y fresca';
      if (lang === 'FRA') return 'Cuir et frais';
      return 'Leather & Fresh';
    }
    
    const isFumNegre = product.id === 'mirall-prod-5';
    if (isFumNegre) {
      if (lang === 'CAT') return 'Oud i sàndal';
      if (lang === 'ESP') return 'Oud y sándalo';
      if (lang === 'FRA') return 'Oud et santal';
      return 'Oud & Sandalwood';
    }
    
    const isNuvolDolc = product.id === 'mirall-prod-6';
    if (isNuvolDolc) {
      if (lang === 'CAT') return 'Fruita i crema';
      if (lang === 'ESP') return 'Fruta y crema';
      if (lang === 'FRA') return 'Fruit et crème';
      return 'Fruit & Creme';
    }
    
    const isVainillaOmbrivola = product.id === 'mirall-prod-7';
    if (isVainillaOmbrivola) {
      if (lang === 'CAT') return 'Fustes seques i vainilla';
      if (lang === 'ESP') return 'Maderas secas y vainilla';
      if (lang === 'FRA') return 'Bois secs et vanille';
      return 'Dry Woods & Vanilla';
    }
    
    const isCireraFosca = product.id === 'mirall-prod-8';
    if (isCireraFosca) {
      if (lang === 'CAT') return 'Dolça i empolsada';
      if (lang === 'ESP') return 'Dulce y empolvada';
      if (lang === 'FRA') return 'Doux et poudré';
      return 'Sweet & Powdery';
    }
    
    const isCalo = product.id === 'mirall-prod-9';
    if (isCalo) {
      if (lang === 'CAT') return 'Empolsada i fresca';
      if (lang === 'ESP') return 'Empolvada y fresca';
      if (lang === 'FRA') return 'Poudré et frais';
      return 'Powdery & Fresh';
    }
    
    const isFlorDeNit = product.id === 'mirall-prod-10';
    if (isFlorDeNit) {
      if (lang === 'CAT') return 'Floral i mesc';
      if (lang === 'ESP') return 'Floral y almizcle';
      if (lang === 'FRA') return 'Floral et musc';
      return 'Floral & Musk';
    }

    if (product.id === 'mirall-prod-11') {
      if (lang === 'CAT') return 'Sensual, radiant i florals suaus';
      if (lang === 'ESP') return 'Sensual, radiante y florales suaves';
      if (lang === 'FRA') return 'Sensuel, radieux et floraux doux';
      return 'Sensual, Radiant & Soft Florals';
    }
    if (product.id === 'mirall-prod-12') {
      if (lang === 'CAT') return 'Aromes minerals, afustades i aspres';
      if (lang === 'ESP') return 'Aromas minerales, amaderados y agrestes';
      if (lang === 'FRA') return 'Aromes minéraux, boisés et sauvages';
      return 'Mineral, Woody & Rugged Aromatics';
    }

    if (lang === 'CAT') return isCaliu ? 'Terrosa i herbal' : 'Floral i fresca';
    if (lang === 'ESP') return isCaliu ? 'Terroso y herbal' : 'Floral y fresca';
    if (lang === 'FRA') return isCaliu ? 'Terreux et herbal' : 'Floral et frais';
    return isCaliu ? 'Earthy & herbal' : 'Floral & fresh';
  };

  const getDiscoverySetLinkInfo = (product) => {
    if (!product || !product.id) return null;
    const isFragrance = product.id.startsWith('mirall-prod-') && !['mirall-prod-11', 'mirall-prod-12'].includes(product.id);
    if (!isFragrance) return null;

    const aspreIds = ['mirall-prod-1', 'mirall-prod-2', 'mirall-prod-3', 'mirall-prod-4', 'mirall-prod-5'];
    const isAspre = aspreIds.includes(product.id);
    const setName = isAspre ? 'Aspre' : 'Suau';

    let prefix = 'Try this fragrance in the ';
    let linkLabel = `${setName} Discovery Set`;
    if (selectedLanguage === 'CAT') {
      prefix = 'Prova aquesta fragància al ';
      linkLabel = `Set de Descobriment ${setName}`;
    } else if (selectedLanguage === 'ESP') {
      prefix = 'Prueba esta fragancia en el ';
      linkLabel = `Set de Descubrimiento ${setName}`;
    } else if (selectedLanguage === 'FRA') {
      prefix = 'Essayez ce parfum dans le ';
      linkLabel = `Coffret Découverte ${setName}`;
    }

    return {
      targetId: isAspre ? 'mirall-prod-12' : 'mirall-prod-11',
      prefix,
      linkLabel,
      text: `${prefix}${linkLabel}`
    };
  };

  const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.ENG;

  const getDisplayPriceVal = (usdAmount) => {
    if (selectedCurrency === 'USD') {
      return usdAmount;
    }
    return Math.ceil(usdAmount * 0.92);
  };

  const getDisplayPrice = (usdAmount) => {
    const val = getDisplayPriceVal(usdAmount);
    return selectedCurrency === 'USD' ? `$${val}` : `€${val}`;
  };

  // Alternates music prompt text index when not playing
  useEffect(() => {
    const interval = setInterval(() => {
      setMusicPromptIndex(prev => (prev === 0 ? 1 : 0));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Configure background ambient audio element volume and preload in-memory Blob URL for instant seeking
  const blobUrlRef = React.useRef(null);
  const usingBlobUrlRef = React.useRef(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.25;
    }

    let cancelled = false;
    let objectUrl = null;

    fetch('/MMW-2.mp3')
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (cancelled || !blob || !audioRef.current) return;
        objectUrl = URL.createObjectURL(blob);
        blobUrlRef.current = objectUrl;
        const audio = audioRef.current;

        // If audio is paused or has a pending seek that was reset to 0 by static server, switch to Blob URL now
        const hasUnfulfilledSeek =
          pendingSeekRef.current !== null &&
          Number.isFinite(pendingSeekRef.current) &&
          Math.abs(audio.currentTime - pendingSeekRef.current) > 1.5;

        if (audio.paused || hasUnfulfilledSeek) {
          const wasPlaying = !audio.paused;
          const targetTime =
            pendingSeekRef.current !== null && Number.isFinite(pendingSeekRef.current)
              ? pendingSeekRef.current
              : audio.currentTime;

          usingBlobUrlRef.current = true;
          audio.src = objectUrl;
          audio.volume = 0.25;
          if (targetTime > 0) {
            pendingSeekRef.current = targetTime;
          }
          audio.load();
          if (wasPlaying) {
            audio.play().then(() => {
              applyPendingAudioSeek();
              setAudioPlaying(true);
            }).catch(() => {});
          }
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  const getValidAudioDuration = () => {
    const rawDuration = audioRef.current?.duration;
    if (Number.isFinite(rawDuration) && rawDuration > 0) {
      return rawDuration;
    }
    if (Number.isFinite(audioDuration) && audioDuration > 0) {
      return audioDuration;
    }
    return 2305.515;
  };

  const applyPendingAudioSeek = () => {
    const audio = audioRef.current;
    if (!audio || pendingSeekRef.current === null || !Number.isFinite(pendingSeekRef.current)) {
      return;
    }
    if (audio.readyState >= 1) {
      const targetTime = pendingSeekRef.current;
      try {
        audio.currentTime = targetTime;
        setAudioCurrentTime(targetTime);
        if (Math.abs(audio.currentTime - targetTime) <= 1.5) {
          pendingSeekRef.current = null;
        }
      } catch (_) {}
    }
  };

  const handleAudioLoadedMetadata = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setAudioDuration(audio.duration);
    }
    applyPendingAudioSeek();
  };

  const handleAudioTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (pendingSeekRef.current !== null && Number.isFinite(pendingSeekRef.current)) {
      if (Math.abs(audio.currentTime - pendingSeekRef.current) <= 1.5) {
        pendingSeekRef.current = null;
      } else {
        applyPendingAudioSeek();
        return;
      }
    }
    setAudioCurrentTime(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setAudioDuration(audio.duration);
    }
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setAudioPlaying(false);
    } else {
      if (blobUrlRef.current && !usingBlobUrlRef.current && audio.currentTime === 0) {
        usingBlobUrlRef.current = true;
        audio.src = blobUrlRef.current;
        audio.volume = 0.25;
      }
      audio.play().then(() => {
        applyPendingAudioSeek();
        setAudioPlaying(true);
      }).catch((err) => {
        console.warn('Audio playback was deferred until user click.', err);
      });
    }
  };

  const handleWaveformClick = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;

    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const duration = getValidAudioDuration();
    if (!Number.isFinite(duration) || duration <= 0) return;

    const targetTime = ratio * duration;
    pendingSeekRef.current = targetTime;
    setAudioCurrentTime(targetTime);

    // If the in-memory Blob URL is ready and not yet active on the element, switch to it so seeking is 100% local in memory
    if (blobUrlRef.current && !usingBlobUrlRef.current) {
      usingBlobUrlRef.current = true;
      audio.src = blobUrlRef.current;
      audio.volume = 0.25;
      audio.load();
      audio.play().then(() => {
        applyPendingAudioSeek();
        setAudioPlaying(true);
      }).catch(() => {});
      return;
    }

    if (audio.readyState >= 1) {
      try {
        audio.currentTime = targetTime;
        if (Math.abs(audio.currentTime - targetTime) <= 1.5) {
          pendingSeekRef.current = null;
        }
      } catch (_) {}
    }

    if (audio.paused) {
      audio.play().then(() => {
        applyPendingAudioSeek();
        setAudioPlaying(true);
      }).catch(() => {});
    }
  };

  const handleWaveformMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const duration = getValidAudioDuration();
    setHoverSeekPercent(ratio * 100);
    setHoverSeekTime(ratio * duration);
  };

  const handleWaveformMouseLeave = () => {
    setHoverSeekTime(null);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioMuted;
    setAudioMuted(!audioMuted);
  };

  const formatAudioTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Helper to hydrate or sync local cart state from a live Shopify Cart object
  const isDiscoverySetProduct = (product) =>
    Boolean(
      product &&
        (product.id === 'mirall-prod-11' ||
          product.id === 'mirall-prod-12' ||
          (product.handle || '').toLowerCase().includes('discovery-set'))
    );

  const getCartItemKey = (item) =>
    item?.lineId ||
    item?.clientKey ||
    `${item?.variant?.id || ''}::${item?.sample || 'none'}`;

  const syncFromShopifyCart = useCallback((shopifyCart, prodList) => {
    if (!shopifyCart) return;
    if (shopifyCart.checkoutUrl) {
      setShopifyCheckoutUrl(shopifyCart.checkoutUrl);
    }
    const edges = shopifyCart.lines?.edges || [];
    if (edges.length === 0) {
      setCart([]);
      return;
    }
    const mapped = edges
      .map(({ node }) => {
        const merch = node?.merchandise;
        if (!merch) return null;
        const matchedProduct =
          (prodList || []).find(
            (p) =>
              p.variants?.some((v) => v.id === merch.id) ||
              (merch.product?.handle && p.handle === merch.product.handle) ||
              (merch.product?.id && p.shopifyId === merch.product.id)
          ) || {
            id: merch.product?.id || merch.id,
            title: merch.product?.title || merch.title || 'MIRALL Fragrance',
            handle: merch.product?.handle || '',
            priceRange: { minVariantPrice: merch.price },
            images: [],
            variants: [merch]
          };
        const matchedVariant =
          matchedProduct.variants?.find((v) => v.id === merch.id) || merch;
        const isDiscovery = isDiscoverySetProduct(matchedProduct);
        return {
          lineId: node.id,
          clientKey: node.id,
          product: matchedProduct,
          variant: matchedVariant,
          quantity: node.quantity,
          sample: isDiscovery ? null : extractSampleFromAttributes(node.attributes)
        };
      })
      .filter(Boolean);
    setCart(mapped);
  }, []);

  // Fetch products and restore any persisted Shopify cart on mount
  useEffect(() => {
    async function loadData() {
      try {
        const prodData = await shopifyService.getProducts();
        setProducts(prodData);

        if (typeof window !== 'undefined') {
          const initialHandle = getProductHandleFromPath(window.location.pathname);
          if (initialHandle) {
            const matched = prodData.find(
              (p) => (p.handle || '').toLowerCase() === initialHandle
            );
            if (matched && openProductDetailsRef.current) {
              openProductDetailsRef.current(matched, { updateUrl: false });
            }
          }
        }

        const storedCartId = shopifyService.getStoredCartId();
        if (storedCartId) {
          const existingCart = await shopifyService.getCart(storedCartId);
          if (existingCart) {
            syncFromShopifyCart(existingCart, prodData);
          }
        }
      } catch (err) {
        console.error('Failed loading products', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [syncFromShopifyCart]);

  // Sync scroll lock when cart, menu, or modal is open
  useEffect(() => {
    if (cartOpen || selectedProduct || menuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
  }, [cartOpen, selectedProduct, menuOpen]);

  // Handle open product details (with live handle refresh + /product/:handle URL sync)
  const openProductDetails = async (product, { updateUrl = true } = {}) => {
    if (!product) return;
    setSelectedProduct(product);
    setActiveImageIndex(0);
    setSelectedVariant(product.variants[0] || null);
    setQuantity(1);
    setSelectedSample('');
    setExpandedNotes({});
    setActiveAccordion({
      inspiration: false,
      olfactoryNotes: false,
      customerImpressions: false
    });

    if (updateUrl && product.handle && typeof window !== 'undefined') {
      const targetProductPath = `/product/${product.handle}`;
      if (window.location.pathname !== targetProductPath) {
        window.history.pushState(
          { page: currentPage, productHandle: product.handle },
          '',
          targetProductPath
        );
      }
    }

    if (product?.handle) {
      const liveProd = await shopifyService.getProductByHandle(product.handle);
      if (liveProd) {
        setProducts((prev) =>
          prev.map((p) => (p.id === liveProd.id || p.handle === liveProd.handle ? liveProd : p))
        );
        setSelectedProduct((curr) =>
          curr && (curr.id === liveProd.id || curr.handle === liveProd.handle) ? liveProd : curr
        );
        setSelectedVariant((currVar) => {
          if (!liveProd.variants || liveProd.variants.length === 0) return currVar;
          return liveProd.variants[0];
        });
      }
    }
  };
  openProductDetailsRef.current = openProductDetails;

  const [nuvolTouchStartX, setNuvolTouchStartX] = useState(null);

  const handleNuvolTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      setNuvolTouchStartX(e.touches[0].clientX);
    }
  };

  const handleNuvolTouchEnd = (e) => {
    if (nuvolTouchStartX === null || !selectedProduct) return;
    const slides = isFragranceProduct(selectedProduct) ? getProductSlides(selectedProduct) : [];
    if (slides.length <= 1) return;
    const diff = nuvolTouchStartX - e.changedTouches[0].clientX;
    if (diff > 40) {
      setActiveImageIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    } else if (diff < -40) {
      setActiveImageIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    }
    setNuvolTouchStartX(null);
  };

  useEffect(() => {
    if (!selectedProduct) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeProductDetails();
        return;
      }
      if (!isFragranceProduct(selectedProduct)) return;
      const slides = getProductSlides(selectedProduct);
      if (slides.length <= 1) return;

      if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProduct, closeProductDetails]);

  // Add to cart (optimistic UI + live Shopify cartCreate / cartLinesAdd)
  const addToCart = async (product, variant, qty, chosenSample = '') => {
    if (!variant || variant.availableForSale === false) return;

    const isDiscovery = isDiscoverySetProduct(product);
    const attributes = isDiscovery ? [] : buildSampleAttributes(chosenSample);
    const canonicalSample = isDiscovery ? null : (attributes[0]?.value || '');
    const displaySample = isDiscovery
      ? null
      : (chosenSample === NO_SAMPLE_VALUE ? NO_SAMPLE_VALUE : canonicalSample);
    const optimisticKey = `${variant.id}::${canonicalSample || 'none'}`;

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => {
        const itemCanonicalSample = isDiscoverySetProduct(item.product)
          ? null
          : (buildSampleAttributes(item.sample)[0]?.value || '');
        return item.variant.id === variant.id && itemCanonicalSample === canonicalSample;
      });

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex] = {
          ...newCart[existingItemIndex],
          quantity: newCart[existingItemIndex].quantity + qty,
          sample: displaySample
        };
        return newCart;
      } else {
        return [
          ...prevCart,
          {
            lineId: null,
            clientKey: optimisticKey,
            product,
            variant,
            quantity: qty,
            sample: displaySample
          }
        ];
      }
    });

    closeProductDetails();
    setCartOpen(true);

    try {
      const updatedShopifyCart = await shopifyService.addLinesToCart(
        variant.id,
        qty,
        attributes
      );
      if (updatedShopifyCart) {
        syncFromShopifyCart(updatedShopifyCart, products);
        if (!isDiscovery && chosenSample === NO_SAMPLE_VALUE) {
          setCart((prev) =>
            prev.map((item) =>
              item.variant.id === variant.id && !item.sample
                ? { ...item, sample: NO_SAMPLE_VALUE }
                : item
            )
          );
        }
      }
    } catch (err) {
      console.error('Failed syncing Add to Cart with Shopify:', err);
    }
  };

  // Update item quantity in cart (scoped to exact cart line so distinct sample selections stay separate)
  const updateCartQty = async (targetItem, newQty) => {
    const targetKey = getCartItemKey(targetItem);

    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => getCartItemKey(item) !== targetKey));
      if (targetItem?.lineId) {
        const updated = await shopifyService.removeCartLines([targetItem.lineId]);
        if (updated) syncFromShopifyCart(updated, products);
      }
    } else {
      setCart((prev) =>
        prev.map((item) =>
          getCartItemKey(item) === targetKey ? { ...item, quantity: newQty } : item
        )
      );
      if (targetItem?.lineId) {
        const isDiscovery = isDiscoverySetProduct(targetItem.product);
        const lineUpdate = {
          id: targetItem.lineId,
          quantity: newQty,
          ...(isDiscovery ? {} : { attributes: buildSampleAttributes(targetItem.sample) })
        };
        const updated = await shopifyService.updateCartLines([lineUpdate]);
        if (updated) syncFromShopifyCart(updated, products);
      }
    }
  };

  // Update complimentary 1ml sample selection on a 30ml bottle cart line
  const updateCartItemSample = async (targetItem, nextSample) => {
    if (!targetItem || isDiscoverySetProduct(targetItem.product)) return;
    const targetKey = getCartItemKey(targetItem);
    const normalizedSample = nextSample || '';
    const attributes = buildSampleAttributes(normalizedSample);

    setCart((prev) =>
      prev.map((item) =>
        getCartItemKey(item) === targetKey
          ? { ...item, sample: normalizedSample }
          : item
      )
    );

    if (targetItem.lineId) {
      const updated = await shopifyService.updateCartLines([
        {
          id: targetItem.lineId,
          quantity: targetItem.quantity,
          attributes
        }
      ]);
      if (updated) {
        syncFromShopifyCart(updated, products);
        if (normalizedSample === NO_SAMPLE_VALUE) {
          setCart((prev) =>
            prev.map((item) =>
              item.lineId === targetItem.lineId
                ? { ...item, sample: NO_SAMPLE_VALUE }
                : item
            )
          );
        }
      }
    }
  };

  // Remove specific line from cart
  const removeFromCart = async (targetItem) => {
    const targetKey = getCartItemKey(targetItem);
    setCart((prev) => prev.filter((item) => getCartItemKey(item) !== targetKey));
    if (targetItem?.lineId) {
      const updated = await shopifyService.removeCartLines([targetItem.lineId]);
      if (updated) syncFromShopifyCart(updated, products);
    }
  };

  // Calculate cart total and quantity count
  const cartTotal = cart.reduce(
    (total, item) => {
      const baseUsdPrice = parseFloat(item.variant.price?.amount || item.variant.price || 118);
      return total + getDisplayPriceVal(baseUsdPrice) * item.quantity;
    },
    0
  );
  
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Handle Checkout
  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      const items = cart.map(item => ({
        variantId: item.variant.id,
        quantity: item.quantity,
        attributes: isDiscoverySetProduct(item.product)
          ? []
          : buildSampleAttributes(item.sample)
      }));
      
      const checkout = await shopifyService.createCheckout(items);
      const targetUrl = checkout.checkoutUrl || checkout.webUrl || shopifyCheckoutUrl;
      
      if (targetUrl && targetUrl.startsWith('#')) {
        setCheckoutSuccess(true);
        setCart([]);
        setCartOpen(false);
      } else if (targetUrl) {
        window.location.href = targetUrl;
      }
    } catch (err) {
      // Never fake a successful order: keep the cart so the customer can retry.
      console.error('Checkout failed:', err);
      alert(err?.message || 'We could not start checkout. Your bag has not been changed, please try again in a moment or contact us.');
    }
  };

  // Scroll to section helper
  const scrollToSection = (id) => {
    setSelectedProduct(null);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const feminineProducts = FEMININE_PRODUCT_IDS
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const masculineProducts = MASCULINE_PRODUCT_IDS
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const getCatalogProducts = () => {
    let ids = ALL_CATALOG_ORDER_IDS;
    if (activeCatalogTab === 'best-sellers') {
      ids = BEST_SELLERS_PRODUCT_IDS;
    } else if (activeCatalogTab === 'feminine') {
      ids = FEMININE_PRODUCT_IDS;
    } else if (activeCatalogTab === 'masculine') {
      ids = MASCULINE_PRODUCT_IDS;
    } else if (activeCatalogTab === 'sets') {
      ids = ['mirall-prod-12', 'mirall-prod-11'];
    }
    return ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  };

  const handleCatalogFilterClick = (tab) => {
    setActiveCatalogTab((prev) => (prev === tab ? null : tab));
    if (catalogScrollRef.current) {
      catalogScrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const catalogProducts = getCatalogProducts();

  const getCatalogStepMetrics = (el) => {
    const card = el.querySelector('.catalog-scroll-card');
    const cardWidth = card ? card.offsetWidth : el.clientWidth || 240;
    const computedStyle = typeof window !== 'undefined' ? window.getComputedStyle(el) : null;
    const gap = computedStyle ? (parseFloat(computedStyle.columnGap || computedStyle.gap) || 0) : 16;
    const itemStep = Math.max(1, cardWidth + gap);
    const visibleCards = Math.max(1, Math.round((el.clientWidth + gap) / itemStep));
    return { cardWidth, gap, itemStep, visibleCards };
  };

  const updateCatalogScrollMetrics = useCallback(() => {
    if (!catalogScrollRef.current) return;
    const el = catalogScrollRef.current;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 8) {
      setScrollProgress({ current: 1, total: 1 });
      return;
    }
    const { itemStep, visibleCards } = getCatalogStepMetrics(el);
    const totalItems = catalogProducts.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / visibleCards));
    if (visibleCards === 1) {
      const currentIdx = Math.round(el.scrollLeft / itemStep);
      const currentPage = Math.min(totalPages, Math.max(1, currentIdx + 1));
      setScrollProgress({ current: currentPage, total: totalPages });
      return;
    }
    const pageFraction = el.scrollLeft / maxScroll;
    const currentPage = Math.min(totalPages, Math.max(1, Math.round(pageFraction * (totalPages - 1)) + 1));
    setScrollProgress({ current: currentPage, total: totalPages });
  }, [catalogProducts.length]);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateCatalogScrollMetrics();
    }, 120);
    window.addEventListener('resize', updateCatalogScrollMetrics);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateCatalogScrollMetrics);
    };
  }, [updateCatalogScrollMetrics, activeCatalogTab]);

  const handleCatalogPrev = () => {
    if (!catalogScrollRef.current) return;
    const el = catalogScrollRef.current;
    const { itemStep, visibleCards } = getCatalogStepMetrics(el);
    const currentIdx = Math.round(el.scrollLeft / itemStep);
    const targetIdx = Math.max(0, currentIdx - visibleCards);
    el.scrollTo({ left: targetIdx * itemStep, behavior: 'smooth' });
  };

  const handleCatalogNext = () => {
    if (!catalogScrollRef.current) return;
    const el = catalogScrollRef.current;
    const { itemStep, visibleCards } = getCatalogStepMetrics(el);
    const currentIdx = Math.round(el.scrollLeft / itemStep);
    const maxIdx = Math.max(0, catalogProducts.length - visibleCards);
    const targetIdx = Math.min(maxIdx, currentIdx + visibleCards);
    el.scrollTo({ left: targetIdx * itemStep, behavior: 'smooth' });
  };

  return (
    <div className="app-layout">
      {/* -------------------------------------------------------------
       * HEADER
       * ------------------------------------------------------------- */}
      <header className={`site-header ${selectedProduct ? 'pdp-active' : ''}`}>
        <div className="header-container">
          {/* Left: Main Logo */}
          <span className="site-logo" onClick={() => { setSelectedProduct(null); navigateToPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <img src="/images/logo_main.png" alt="MIRALL" className="header-logo-image-main" />
          </span>
          
          {/* Right: Actions (Music player, Shopping bag, and Hamburger menu) */}
          <div className="header-actions">
            {/* Miniature Segmented Equalizer Waveform Audio Player */}
            <div className="music-player-container">
              <audio
                ref={audioRef}
                src="/MMW-2.mp3"
                preload="metadata"
                loop
                onLoadedMetadata={handleAudioLoadedMetadata}
                onDurationChange={handleAudioLoadedMetadata}
                onCanPlay={applyPendingAudioSeek}
                onTimeUpdate={handleAudioTimeUpdate}
                onPlay={() => setAudioPlaying(true)}
                onPause={() => setAudioPlaying(false)}
                onError={() => console.warn('Background audio failed to load: /MMW-2.mp3')}
                style={{ display: 'none' }}
              />
              {!audioPlaying && audioCurrentTime === 0 && (() => {
                const promptText = musicPromptIndex === 0 ? t.musicPrompt1 : t.musicPrompt2;
                const words = (promptText || '').trim().split(/\s+/);
                const splitIdx = Math.floor(words.length / 2);
                return (
                  <span className="music-prompt-text">
                    {words.length > 1 ? (
                      <>
                        {words.slice(0, splitIdx).join(' ')}
                        <br className="mobile-prompt-break" />{' '}
                        {words.slice(splitIdx).join(' ')}
                      </>
                    ) : promptText}
                  </span>
                );
              })()}
              <button 
                className="music-toggle-btn" 
                onClick={toggleAudio}
                title={audioPlaying ? "Pause ambient music" : "Play ambient music"}
                aria-label="Ambient music toggle"
              >
                {audioPlaying ? (
                  <Pause size={12} fill="currentColor" strokeWidth={1.5} />
                ) : (
                  <Play size={12} fill="currentColor" strokeWidth={1.5} />
                )}
              </button>
              
              {/* Miniature Segmented Equalizer Waveform Scrubber */}
              <div 
                className={`header-mini-waveform ${audioPlaying ? 'playing' : ''}`}
                onClick={handleWaveformClick}
                onMouseMove={handleWaveformMouseMove}
                onMouseLeave={handleWaveformMouseLeave}
                title="Click or drag anywhere on waveform to select section of the mix"
                aria-label="Interactive ambient mix waveform"
              >
                {HEADER_WAVEFORM_HEIGHTS.map((heightPercent, index) => {
                  const totalBars = HEADER_WAVEFORM_HEIGHTS.length;
                  const barProgress = (index + 0.5) / totalBars;
                  const validDuration = Number.isFinite(audioDuration) && audioDuration > 0 ? audioDuration : 2305.515;
                  const currentProgress = audioCurrentTime / validDuration;
                  const isPassed = barProgress <= currentProgress;
                  const isCurrent = Math.abs(barProgress - currentProgress) < (1 / totalBars);

                  return (
                    <div 
                      key={`hwbar-${index}`} 
                      className={`header-wave-col ${isPassed ? 'passed' : ''} ${isCurrent && audioPlaying ? 'current' : ''}`}
                    >
                      <div 
                        className="header-wave-fill" 
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                  );
                })}

                {/* Hover Timestamp Tooltip */}
                {hoverSeekTime !== null && (
                  <div 
                    className="header-wave-tooltip" 
                    style={{ left: `${hoverSeekPercent}%` }}
                  >
                    {formatAudioTime(hoverSeekTime)}
                  </div>
                )}
              </div>
            </div>

            {/* Shopping bag button */}
            <button 
              className="header-btn" 
              onClick={() => setCartOpen(true)} 
              aria-label={`Cart with ${cartCount} items`}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && <span className="cart-count-badge">{cartCount}</span>}
            </button>

            {/* Hamburger menu trigger */}
            <button 
              className="hamburger-btn" 
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <img src="/images/hamburger.png" alt="Menu" className="hamburger-logo-image" />
            </button>
          </div>
        </div>
      </header>

      {/* -------------------------------------------------------------
       * HOME VIEW (HERO & CATALOG)
       * ------------------------------------------------------------- */}
      {currentPage === 'home' && (
        <>
          {/* HERO SECTION (EDITORIAL AUTO-FADING SLIDESHOW) */}
          <section className="hero-banner">
            <div className="hero-bg-container">
              {HERO_SLIDES.map((slide, index) => (
                <div 
                  key={slide.id}
                  className={`hero-slide-wrapper ${index === heroSlideIndex ? 'active' : ''}`}
                >
                  <picture>
                    {slide.mobileSrc && (
                      <source media="(max-width: 768px)" srcSet={slide.mobileSrc} />
                    )}
                    <SafeImage 
                      src={slide.src} 
                      fallback={slide.fallback} 
                      alt={slide.alt} 
                      className="hero-bg" 
                    />
                  </picture>
                </div>
              ))}

              {/* Minimalist Carousel Slide Indicators */}
              <div className="hero-slide-indicators" aria-label="Hero carousel navigation">
                {HERO_SLIDES.map((slide, index) => (
                  <button
                    key={`dot-${slide.id}`}
                    type="button"
                    className={`hero-slide-dot ${index === heroSlideIndex ? 'active' : ''}`}
                    onClick={() => setHeroSlideIndex(index)}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* PRODUCT CATALOG (EDITORIAL HORIZONTAL SCROLL CAROUSEL) */}
          <section id="catalog" className="section-catalog">
            <div className="container-catalog">
              {/* Top Bar: Left Filter Tabs + Right Pagination Controls */}
              <div className="catalog-toolbar-row">
                {/* Top Left: Filter Pills */}
                <div className="catalog-filter-tabs">
                  <button
                    type="button"
                    className={`catalog-filter-btn ${activeCatalogTab === 'best-sellers' ? 'active' : ''}`}
                    aria-pressed={activeCatalogTab === 'best-sellers'}
                    onClick={() => handleCatalogFilterClick('best-sellers')}
                  >
                    {t.tabBestSellers}
                  </button>
                  <button
                    type="button"
                    className={`catalog-filter-btn ${activeCatalogTab === 'feminine' ? 'active' : ''}`}
                    aria-pressed={activeCatalogTab === 'feminine'}
                    onClick={() => handleCatalogFilterClick('feminine')}
                  >
                    {t.tabFeminine}
                  </button>
                  <button
                    type="button"
                    className={`catalog-filter-btn ${activeCatalogTab === 'masculine' ? 'active' : ''}`}
                    aria-pressed={activeCatalogTab === 'masculine'}
                    onClick={() => handleCatalogFilterClick('masculine')}
                  >
                    {t.tabMasculine}
                  </button>
                  <button
                    type="button"
                    className={`catalog-filter-btn ${activeCatalogTab === 'sets' ? 'active' : ''}`}
                    aria-pressed={activeCatalogTab === 'sets'}
                    onClick={() => handleCatalogFilterClick('sets')}
                  >
                    {t.tabDiscoverySets}
                  </button>
                </div>

                {/* Top Right: Pagination Arrows & Counter */}
                <div className="catalog-pagination-ctrl">
                  <button
                    type="button"
                    className="catalog-nav-arrow-btn"
                    onClick={handleCatalogPrev}
                    aria-label="Scroll left"
                    title="Previous"
                  >
                    <ChevronLeft size={16} strokeWidth={1.5} />
                  </button>
                  <span className="catalog-page-counter">
                    {scrollProgress.current}/{scrollProgress.total}
                  </span>
                  <button
                    type="button"
                    className="catalog-nav-arrow-btn"
                    onClick={handleCatalogNext}
                    aria-label="Scroll right"
                    title="Next"
                  >
                    <ChevronRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Horizontal Multi-Item Scroll Track */}
              {loading ? (
                <div style={{ textAlign: 'center', padding: '100px 0', fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>
                  {t.loadingLabel}
                </div>
              ) : (
                <div 
                  className="catalog-scroll-track" 
                  ref={catalogScrollRef}
                  onScroll={updateCatalogScrollMetrics}
                >
                  {catalogProducts.map((product, index) => {
                    const isDiscoverySet = product.id === 'mirall-prod-11' || product.id === 'mirall-prod-12';
                    const mainImg = product.images?.[0]?.url || '';
                    const hoverImg = product.images?.[1]?.url || mainImg;
                    const isActiveMobileCard = index === scrollProgress.current - 1;
                    
                    const fallbackMain = getFallbackImage(product.id, 0);
                    const fallbackHover = getFallbackImage(product.id, 1);

                    return (
                      <div 
                        key={`${activeCatalogTab || 'all'}-${product.id}`} 
                        className={`catalog-scroll-card product-card animate-fade-in ${isActiveMobileCard ? 'mobile-active-card' : ''}`}
                        onClick={() => openProductDetails(product)}
                      >
                        <div className="product-card-image-wrapper">
                          {isDiscoverySet && (
                            <div className="carousel-set-badge">
                              <span>{t.setFiveByTwoBadge}</span>
                            </div>
                          )}
                          <SafeImage 
                            src={mainImg} 
                            fallback={fallbackMain} 
                            alt={product.title} 
                            className="product-card-image" 
                          />
                          <SafeImage 
                            src={hoverImg} 
                            fallback={fallbackHover} 
                            alt={`${product.title} secondary`} 
                            className="product-card-hover-image" 
                          />
                          <button 
                            className="quick-add-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(product, product.variants[0] || null, 1);
                            }}
                            aria-label={`Add ${product.title} to cart`}
                            title="Add to cart"
                          >
                            <span className="quick-add-text">
                              {t.addToCart}
                            </span>
                            <span className="quick-add-icon">
                              <ShoppingBag size={13} strokeWidth={1.2} />
                            </span>
                          </button>
                        </div>
                        <div className="product-card-details">
                          <div className="product-card-header-row">
                            <h3 className="product-card-title">
                              {renderProductTitle(product.title)}
                            </h3>
                            <p className="product-card-price">
                              {getDisplayPrice(parseFloat(product.priceRange?.minVariantPrice?.amount || 118))}
                            </p>
                          </div>
                          {!isDiscoverySet && (
                            <p className="product-card-type-size">
                              {'AIGUA DE PERFUM \u00A0\u00A0\u00A0\u00A0\u00A0 30ml.'}
                            </p>
                          )}
                          <p className={isDiscoverySet ? "product-card-type-size" : "product-card-notes"}>
                            {getTwoLineNotes(product, selectedLanguage).filter(Boolean).join(' · ')}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* -------------------------------------------------------------
       * FEMININE COLLECTION PAGE
       * ------------------------------------------------------------- */}
      {currentPage === 'feminine' && (
        <main className="page-collection animate-fade-in">
          <div className="container collection-container">
            <div className="editorial-page-breadcrumb">
              <span className="breadcrumb-nav-link" onClick={() => { navigateToPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                MIRALL
              </span>
              <span className="breadcrumb-nav-sep">/</span>
              <span className="breadcrumb-nav-active">{t.menuFeminine}</span>
            </div>

            <div className="collection-header-block">
              <p className="about-origin-badge">{t.collectionBadge}</p>
              <h1 className="collection-main-heading">{t.feminineTitle}</h1>
              
              <div className="collection-wave-divider" aria-hidden="true">
                <svg viewBox="0 0 100 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="collection-wave-svg">
                  <path 
                    d="M 2 2 C 7 10 13 10 18 2 C 23 10 29 10 34 2 C 39 10 45 10 50 2 C 55 10 61 10 66 2 C 71 10 77 10 82 2 C 87 10 93 10 98 2" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                  />
                </svg>
              </div>

              <p className="collection-subtitle-text">
                {t.feminineSubtitle}
              </p>
            </div>

            <CollectionCarousel 
              items={feminineProducts}
              onSelectProduct={openProductDetails}
              onAddToCart={addToCart}
              selectedLanguage={selectedLanguage}
              getDisplayPrice={getDisplayPrice}
              getFallbackImage={getFallbackImage}
            />

            <div className="collection-action-bottom">
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => { navigateToPage('home'); setTimeout(() => scrollToSection('catalog'), 100); }}
              >
                <span>{t.viewAllBtn}</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* -------------------------------------------------------------
       * MASCULINE COLLECTION PAGE
       * ------------------------------------------------------------- */}
      {currentPage === 'masculine' && (
        <main className="page-collection animate-fade-in">
          <div className="container collection-container">
            <div className="editorial-page-breadcrumb">
              <span className="breadcrumb-nav-link" onClick={() => { navigateToPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                MIRALL
              </span>
              <span className="breadcrumb-nav-sep">/</span>
              <span className="breadcrumb-nav-active">{t.menuMasculine}</span>
            </div>

            <div className="collection-header-block">
              <p className="about-origin-badge">{t.collectionBadge}</p>
              <h1 className="collection-main-heading">{t.masculineTitle}</h1>
              
              <div className="collection-wave-divider" aria-hidden="true">
                <svg viewBox="0 0 100 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="collection-wave-svg">
                  <path 
                    d="M 2 2 C 7 10 13 10 18 2 C 23 10 29 10 34 2 C 39 10 45 10 50 2 C 55 10 61 10 66 2 C 71 10 77 10 82 2 C 87 10 93 10 98 2" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                  />
                </svg>
              </div>

              <p className="collection-subtitle-text">
                {t.masculineSubtitle}
              </p>
            </div>

            <CollectionCarousel 
              items={masculineProducts}
              onSelectProduct={openProductDetails}
              onAddToCart={addToCart}
              selectedLanguage={selectedLanguage}
              getDisplayPrice={getDisplayPrice}
              getFallbackImage={getFallbackImage}
            />

            <div className="collection-action-bottom">
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={() => { navigateToPage('home'); setTimeout(() => scrollToSection('catalog'), 100); }}
              >
                <span>{t.viewAllBtn}</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* -------------------------------------------------------------
       * OUR STORY PAGE (ATELIER PHILOSOPHY & MINDFUL LUXURY)
       * ------------------------------------------------------------- */}
      {(currentPage === 'our-story' || currentPage === 'about') && (
        <OurStory 
          t={t}
          onNavigateHome={() => {
            navigateToPage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onExploreCollection={() => {
            navigateToPage('home');
            setTimeout(() => scrollToSection('catalog'), 100);
          }}
        />
      )}

      {/* -------------------------------------------------------------
       * DEDICATED STORE PAGE (EN ESTILO)
       * ------------------------------------------------------------- */}
      {currentPage === 'store' && (
        <main className="page-store animate-fade-in">
          <div className="store-backdrop-wrapper">
            <img 
              src="/images/store_interior.jpg" 
              alt="MIRALL - en Estilo Store" 
              className="store-backdrop-image" 
            />
            <div className="store-backdrop-overlay"></div>
          </div>

          <div className="store-content-container">
            <div className="editorial-page-breadcrumb store-breadcrumb">
              <span className="breadcrumb-nav-link" onClick={() => { navigateToPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                MIRALL
              </span>
              <span className="breadcrumb-nav-sep">/</span>
              <span className="breadcrumb-nav-active">{t.menuStore}</span>
            </div>

            <div className="store-editorial-badge">
              <span>{t.storeEditorialBadge}</span>
            </div>

            <h1 className="store-main-heading">{t.storeMainHeading}</h1>

            {/* Signature Brand Wave Divider */}
            <div className="store-wave-divider" aria-hidden="true">
              <svg viewBox="0 0 100 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="store-wave-svg">
                <path 
                  d="M 2 2 C 7 10 13 10 18 2 C 23 10 29 10 34 2 C 39 10 45 10 50 2 C 55 10 61 10 66 2 C 71 10 77 10 82 2 C 87 10 93 10 98 2" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                />
              </svg>
            </div>

            <p className="store-announcement">
              {t.storeAnnouncement}
            </p>

            <p className="store-location-detail">
              {t.storeLocation}
            </p>

            {/* Centered Editorial Product Card Layout for the Store Item */}
            {(() => {
              const storeItem = products.find((p) => p.id === 'mirall-prod-2') || products[1];
              if (!storeItem) return null;
              const mainImg = storeItem.images?.[0]?.url || '';
              const hoverImg = storeItem.images?.[1]?.url || mainImg;
              const fallbackMain = getFallbackImage('mirall-prod-2', 0);
              const fallbackHover = getFallbackImage('mirall-prod-2', 1);
              const storeNotes = getTwoLineNotes(storeItem, selectedLanguage);

              return (
                <div 
                  className="store-product-card-centered"
                  onClick={() => openProductDetails(storeItem)}
                >
                  <div className="store-product-image-wrapper">
                    <SafeImage 
                      src={mainImg} 
                      fallback={fallbackMain} 
                      alt={storeItem.title} 
                      className="store-product-image" 
                    />
                    <SafeImage 
                      src={hoverImg} 
                      fallback={fallbackHover} 
                      alt={`${storeItem.title} secondary`} 
                      className="store-product-hover-image" 
                    />
                    <button 
                      className="quick-add-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(storeItem, storeItem.variants[0] || null, 1);
                      }}
                      aria-label={`Add ${storeItem.title} to cart`}
                      title="Add to cart"
                    >
                      <span className="quick-add-text">
                        {t.addToCart}
                      </span>
                      <span className="quick-add-icon">
                        <ShoppingBag size={13} strokeWidth={1.2} />
                      </span>
                    </button>
                  </div>

                  <div className="store-product-details-centered">
                    <h2 className="store-product-title">
                      {renderProductTitle(storeItem.title)}
                    </h2>
                    
                    <p className="store-product-subtitle">
                      Aigua de Perfum · 30ml
                    </p>
                    
                    <p className="store-product-price">
                      {getDisplayPrice(parseFloat(storeItem.priceRange?.minVariantPrice?.amount || 118))}
                    </p>

                    <div className="store-product-notes-wrapper">
                      <p className="store-product-notes-line">{storeNotes[0]}</p>
                      <p className="store-product-notes-line">{storeNotes[1]}</p>
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="store-action-wrap">
              <button 
                type="button"
                className="store-return-btn"
                onClick={() => { navigateToPage('home'); setTimeout(() => scrollToSection('catalog'), 100); }}
              >
                <span>{t.storeReturnBtn}</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* -------------------------------------------------------------
       * GENERAL INFORMATION PAGE
       * ------------------------------------------------------------- */}
      {currentPage === 'general' && (
        <main className="page-editorial-doc animate-fade-in">
          <div className="container doc-container">
            <div className="editorial-page-breadcrumb">
              <span className="breadcrumb-nav-link" onClick={() => { navigateToPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                MIRALL
              </span>
              <span className="breadcrumb-nav-sep">/</span>
              <span className="breadcrumb-nav-active">{t.menuGeneralInfo}</span>
            </div>

            <div className="doc-header-block">
              <h1 className="about-origin-title">{t.menuGeneralInfo}</h1>
            </div>

            <div className="doc-policy-sections-wrapper">
              {/* SECTION 1: SHIPPING AND DELIVERY */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.generalShippingTitle}</h2>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalShippingSubtitle1}</h3>
                  <p className="doc-policy-text">{t.generalShippingZoneIntro}</p>
                  
                  {Array.isArray(t.generalShippingZones) && (
                    <ul className="doc-policy-bullet-list">
                      {t.generalShippingZones.map((zone, idx) => (
                        <li key={idx} className="doc-policy-bullet-item">{zone}</li>
                      ))}
                    </ul>
                  )}

                  <p className="doc-policy-text doc-policy-notice-text">
                    {t.generalShippingZoneNote}
                  </p>
                </div>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalShippingSubtitle2}</h3>
                  <div className="doc-policy-items-list">
                    <p className="doc-policy-item">
                      <strong className="doc-policy-label">{t.generalShippingCostLabel}</strong>{' '}
                      <span className="doc-policy-body">{t.generalShippingCostText}</span>
                    </p>
                    <p className="doc-policy-item">
                      <strong className="doc-policy-label">{t.generalShippingProcessingLabel}</strong>{' '}
                      <span className="doc-policy-body">{t.generalShippingProcessingText}</span>
                    </p>
                    <p className="doc-policy-item">
                      <strong className="doc-policy-label">{t.generalShippingSignatureLabel}</strong>{' '}
                      <span className="doc-policy-body">{t.generalShippingSignatureText}</span>
                    </p>
                    <p className="doc-policy-item">
                      <strong className="doc-policy-label">{t.generalShippingTrackingLabel}</strong>{' '}
                      <span className="doc-policy-body">{t.generalShippingTrackingText}</span>
                    </p>
                  </div>
                </div>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalShippingSubtitle3}</h3>
                  <p className="doc-policy-text">{t.generalShippingDiscrepanciesP1}</p>
                  <p className="doc-policy-text">{t.generalShippingDiscrepanciesP2}</p>
                </div>
              </section>

              {/* SECTION 2: RETURNS, EXCHANGES & REFUNDS */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.generalReturnsTitle}</h2>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalReturnsSubtitle1}</h3>
                  <p className="doc-policy-text">{t.generalReturnsConditionsIntro}</p>
                  
                  {Array.isArray(t.generalReturnsConditions) && (
                    <ul className="doc-policy-bullet-list">
                      {t.generalReturnsConditions.map((cond, idx) => (
                        <li key={idx} className="doc-policy-bullet-item">{cond}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalReturnsSubtitle2}</h3>
                  <p className="doc-policy-text">{t.generalReturnsProcessIntro}</p>
                  
                  {Array.isArray(t.generalReturnsSteps) && (
                    <div className="doc-policy-items-list">
                      {t.generalReturnsSteps.map((step, idx) => (
                        <p key={idx} className="doc-policy-item">
                          <strong className="doc-policy-label">{step.label}</strong>{' '}
                          <span className="doc-policy-body">{step.text}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalReturnsSubtitle3}</h3>
                  <p className="doc-policy-text">{t.generalRefundsText}</p>
                </div>
              </section>

              {/* SECTION 3: ORDER POLICIES & LEGAL */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.generalOrderPoliciesTitle}</h2>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalOrderSubtitle1}</h3>
                  <p className="doc-policy-text">{t.generalOrderLimitText}</p>
                </div>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalOrderSubtitle2}</h3>
                  <p className="doc-policy-text">{t.generalIPText}</p>
                </div>
              </section>

              {/* SECTION 4: CALIFORNIA PROPOSITION 65 */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.generalProp65Title}</h2>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalProp65Subtitle1}</h3>
                  <p className="doc-policy-text">{t.generalProp65P1}</p>
                  <p className="doc-policy-text">{t.generalProp65P2}</p>
                </div>

                <div className="doc-sub-section">
                  <h3 className="doc-sub-title">{t.generalProp65Subtitle2}</h3>
                  <p className="doc-policy-item">
                    <strong className="doc-policy-label">{t.generalProp65WarningLabel}</strong>{' '}
                    <span className="doc-policy-body">{t.generalProp65WarningText}</span>
                  </p>
                </div>
              </section>
            </div>

            <div className="doc-action-center" style={{ marginTop: '60px' }}>
              <button 
                className="btn-secondary" 
                onClick={() => { setCurrentPage('home'); setTimeout(() => scrollToSection('catalog'), 100); }}
              >
                <span>{t.viewCollectionBtn}</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* -------------------------------------------------------------
       * CONTACT PAGE
       * ------------------------------------------------------------- */}
      {currentPage === 'contact' && (
        <main className="page-editorial-doc animate-fade-in">
          <div className="container doc-container">
            <div className="editorial-page-breadcrumb">
              <span className="breadcrumb-nav-link" onClick={() => { navigateToPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                MIRALL
              </span>
              <span className="breadcrumb-nav-sep">/</span>
              <span className="breadcrumb-nav-active">{t.menuContact}</span>
            </div>

            <div className="doc-header-block">
              <h1 className="about-origin-title">{t.contactHeading}</h1>
            </div>

            <div className="doc-content-grid">
              <div className="doc-block-card">
                <h3 className="doc-block-title">{t.contactCard1Title}</h3>
                <p className="doc-block-body">
                  {t.contactCard1Body}
                </p>
                <p className="doc-highlight-contact">
                  <a href="mailto:hola@mirallperfums.com" className="doc-link-underlined">
                    hola@mirallperfums.com
                  </a>
                </p>
              </div>

              <div className="doc-block-card">
                <h3 className="doc-block-title">{t.contactCard2Title}</h3>
                <p className="doc-block-body" style={{ whiteSpace: 'pre-line' }}>
                  {t.contactCard2Body}
                </p>
                <p className="doc-block-body">
                  <strong style={{ color: '#111111', fontWeight: 600 }}>{t.contactCard2Opening}</strong>
                </p>
                <p className="doc-block-body">
                  {t.contactCard2Appt}
                </p>
              </div>
            </div>

            <div className="doc-action-center">
              <button 
                className="btn-secondary" 
                onClick={() => { navigateToPage('home'); setTimeout(() => scrollToSection('catalog'), 100); }}
              >
                <span>{t.viewCollectionBtn}</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* -------------------------------------------------------------
       * PRIVACY POLICY PAGE
       * ------------------------------------------------------------- */}
      {currentPage === 'privacy' && (
        <main className="page-editorial-doc animate-fade-in">
          <div className="container doc-container">
            <div className="editorial-page-breadcrumb">
              <span className="breadcrumb-nav-link" onClick={() => { navigateToPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                MIRALL
              </span>
              <span className="breadcrumb-nav-sep">/</span>
              <span className="breadcrumb-nav-active">{t.menuPrivacy}</span>
            </div>

            <div className="doc-header-block">
              <h1 className="about-origin-title">{t.menuPrivacy}</h1>
              {t.privacyLastUpdated && (
                <p className="doc-meta-date" style={{ marginTop: '10px', fontSize: '0.85rem', color: '#777777', letterSpacing: '0.04em' }}>
                  {t.privacyLastUpdated}
                </p>
              )}
            </div>

            {/* Intro Lead Paragraphs */}
            <div className="doc-intro-block" style={{ marginBottom: '40px' }}>
              <p className="doc-policy-text" style={{ fontSize: '0.96rem', lineHeight: '1.8', marginBottom: '14px' }}>
                {t.privacyIntro1}
              </p>
              <p className="doc-policy-text" style={{ fontSize: '0.96rem', lineHeight: '1.8' }}>
                {t.privacyIntro2}
              </p>
            </div>

            <div className="doc-policy-sections-wrapper">
              {/* SECTION 1: INFORMATION WE COLLECT */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec1Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec1Intro}</p>
                  {Array.isArray(t.privacySec1Items) && (
                    <div className="doc-policy-items-list">
                      {t.privacySec1Items.map((item, idx) => (
                        <p key={idx} className="doc-policy-item">
                          <strong className="doc-policy-label">{item.label}</strong>{' '}
                          <span className="doc-policy-body">{item.text}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* SECTION 2: HOW WE USE YOUR INFORMATION */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec2Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec2Intro}</p>
                  {Array.isArray(t.privacySec2Items) && (
                    <div className="doc-policy-items-list">
                      {t.privacySec2Items.map((item, idx) => (
                        <p key={idx} className="doc-policy-item">
                          <strong className="doc-policy-label">{item.label}</strong>{' '}
                          <span className="doc-policy-body">{item.text}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* SECTION 3: SHARING OF PERSONAL INFORMATION */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec3Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec3Intro}</p>
                  {Array.isArray(t.privacySec3Items) && (
                    <div className="doc-policy-items-list">
                      {t.privacySec3Items.map((item, idx) => (
                        <p key={idx} className="doc-policy-item">
                          <strong className="doc-policy-label">{item.label}</strong>{' '}
                          <span className="doc-policy-body">{item.text}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* SECTION 4: COOKIES & TRACKING TECHNOLOGIES */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec4Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec4Intro}</p>
                  {Array.isArray(t.privacySec4Items) && (
                    <div className="doc-policy-items-list">
                      {t.privacySec4Items.map((item, idx) => (
                        <p key={idx} className="doc-policy-item">
                          <strong className="doc-policy-label">{item.label}</strong>{' '}
                          <span className="doc-policy-body">{item.text}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* SECTION 5: INTERNATIONAL TRANSFERS */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec5Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec5P1}</p>
                  <p className="doc-policy-text">{t.privacySec5P2}</p>
                </div>
              </section>

              {/* SECTION 6: DATA RETENTION */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec6Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec6P}</p>
                </div>
              </section>

              {/* SECTION 7: YOUR PRIVACY RIGHTS */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec7Title}</h2>
                <p className="doc-policy-text">{t.privacySec7Intro}</p>

                {/* Sub A */}
                <div className="doc-sub-section" style={{ marginTop: '10px' }}>
                  <h3 className="doc-sub-title">{t.privacySec7SubATitle}</h3>
                  <p className="doc-policy-text">{t.privacySec7SubAIntro}</p>
                  {Array.isArray(t.privacySec7SubABullets) && (
                    <ul className="doc-policy-bullet-list">
                      {t.privacySec7SubABullets.map((bullet, idx) => (
                        <li key={idx} className="doc-policy-bullet-item">{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Sub B */}
                <div className="doc-sub-section" style={{ marginTop: '16px' }}>
                  <h3 className="doc-sub-title">{t.privacySec7SubBTitle}</h3>
                  <p className="doc-policy-text">{t.privacySec7SubBIntro}</p>
                  {Array.isArray(t.privacySec7SubBItems) && (
                    <div className="doc-policy-items-list">
                      {t.privacySec7SubBItems.map((item, idx) => (
                        <p key={idx} className="doc-policy-item">
                          <strong className="doc-policy-label">{item.label}</strong>{' '}
                          <span className="doc-policy-body">{item.text}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* SECTION 8: CHILDREN'S PRIVACY */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec8Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec8P}</p>
                </div>
              </section>

              {/* SECTION 9: CONTACT US */}
              <section className="doc-policy-section">
                <h2 className="doc-section-title">{t.privacySec9Title}</h2>
                <div className="doc-sub-section">
                  <p className="doc-policy-text">{t.privacySec9Intro}</p>
                  <div className="doc-policy-notice-text" style={{ marginTop: '10px' }}>
                    <p style={{ margin: '0 0 6px 0', fontSize: '0.92rem', color: '#111' }}>
                      <strong>{t.privacyContactBrand || 'MIRALL LLC'}</strong>
                    </p>
                    <p style={{ margin: 0, fontSize: '0.92rem' }}>
                      <span style={{ color: '#666' }}>Email: </span>
                      <a href="mailto:hola@mirallperfums.com" className="doc-link-underlined">
                        {t.privacyContactEmail || 'hola@mirallperfums.com'}
                      </a>
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <div className="doc-action-center" style={{ marginTop: '60px' }}>
              <button 
                className="btn-secondary" 
                onClick={() => { navigateToPage('home'); setTimeout(() => scrollToSection('catalog'), 100); }}
              >
                <span>{t.viewCollectionBtn}</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* -------------------------------------------------------------
       * SITE FOOTER
       * ------------------------------------------------------------- */}
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-links-row">
            <div className="footer-left-links">
              <button 
                type="button" 
                className="footer-editorial-link" 
                onClick={() => { navigateToPage('general'); setSelectedProduct(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                {t.footerGeneral || "GENERAL"}
              </button>
              <button 
                type="button" 
                className="footer-editorial-link" 
                onClick={() => { navigateToPage('contact'); setSelectedProduct(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                {t.footerContact || "CONTACT"}
              </button>
            </div>

            <div className="footer-copyright-centered">
              <p className="footer-copyright-text">
                2026 <span className="footer-brand-estilo">MIRALL LLC</span>. {t.footerCopyrightRights || "ALL RIGHTS RESERVED."}
              </p>
            </div>

            <div className="footer-right-links">
              <button 
                type="button" 
                className="footer-editorial-link" 
                onClick={() => { navigateToPage('privacy'); setSelectedProduct(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                {t.footerPrivacy || "PRIVACY"}
              </button>
              <button 
                type="button" 
                className="footer-editorial-link" 
                onClick={() => { navigateToPage('our-story'); setSelectedProduct(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                {t.footerOurStory || t.footerAbout || "OUR STORY"}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* -------------------------------------------------------------
       * PRODUCT DETAIL MODAL
       * ------------------------------------------------------------- */}
      {selectedProduct && (
        <div 
          className={`modal-overlay ${isFragranceProduct(selectedProduct) ? 'has-tall-pdp' : ''}`} 
          onClick={closeProductDetails}
        >
          <div 
            className={`modal-container ${isFragranceProduct(selectedProduct) ? 'modal-nuvol-container' : ''}`} 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              type="button" 
              className="modal-close-btn" 
              onClick={closeProductDetails}
              aria-label="Close product details"
              title="Close"
            >
              <X size={20} strokeWidth={1.5} />
            </button>

            {/* Left Column: Fragrance Slideshow (Template for Fragrances 1-10) or Discovery Set Gallery */}
            <div className={`modal-gallery-container ${isFragranceProduct(selectedProduct) ? 'nuvol-gallery-container' : ''}`}>
              {isFragranceProduct(selectedProduct) ? (() => {
                const slides = getProductSlides(selectedProduct);
                const currentSlide = slides[activeImageIndex % slides.length] || slides[0];
                return (
                  <div className="nuvol-slideshow-container">
                    <div 
                      className="nuvol-slideshow-wrapper"
                      onTouchStart={handleNuvolTouchStart}
                      onTouchEnd={handleNuvolTouchEnd}
                    >
                      {slides.length > 1 && (
                        <button 
                          type="button" 
                          className="nuvol-slideshow-arrow arrow-left" 
                          onClick={() => setActiveImageIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                          aria-label="Previous image"
                          title="Previous image"
                        >
                          <ChevronLeft size={28} strokeWidth={1.25} />
                        </button>
                      )}

                      <div className="nuvol-slideshow-frame">
                        <SafeImage 
                          key={`${selectedProduct.id}-${activeImageIndex}`}
                          src={currentSlide?.url} 
                          fallback={getFallbackImage(selectedProduct.id, activeImageIndex % slides.length)}
                          alt={currentSlide?.altText || selectedProduct.title} 
                          className="nuvol-slideshow-img nuvol-slide-fade" 
                        />
                      </div>

                      {slides.length > 1 && (
                        <button 
                          type="button" 
                          className="nuvol-slideshow-arrow arrow-right" 
                          onClick={() => setActiveImageIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
                          aria-label="Next image"
                          title="Next image"
                        >
                          <ChevronRight size={28} strokeWidth={1.25} />
                        </button>
                      )}

                      {slides.length > 1 && (
                        <div className="nuvol-slideshow-pagination">
                          {slides.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              className={`nuvol-pagination-dot ${idx === (activeImageIndex % slides.length) ? 'active' : ''}`}
                              onClick={() => setActiveImageIndex(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })() : (
                <>
                  <div className="modal-main-image-wrapper">
                    <SafeImage 
                      src={selectedProduct.images?.[activeImageIndex]?.url} 
                      fallback={getFallbackImage(selectedProduct.id, activeImageIndex)}
                      alt={selectedProduct.title} 
                      className="modal-main-image" 
                    />
                  </div>
                  {selectedProduct.images?.length > 1 && (
                    <div className="modal-thumbnails">
                      {selectedProduct.images?.map((img, idx) => (
                        <div 
                          key={idx}
                          className={`modal-thumbnail-wrapper ${idx === activeImageIndex ? 'active' : ''}`}
                          onClick={() => setActiveImageIndex(idx)}
                        >
                          <SafeImage 
                            src={img.url} 
                            fallback={getFallbackImage(selectedProduct.id, idx)}
                            alt={`${selectedProduct.title} thumbnail ${idx + 1}`} 
                            className="modal-thumbnail" 
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Right Column: Product details and actions */}
            <div className="modal-info-panel">
              <h2 className="modal-title">{renderProductTitle(selectedProduct.title)}</h2>
              <div className="modal-meta" style={{ margin: '10px 0 15px 0', padding: 0 }}>
                {isModalDiscoverySet ? (
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px 10px' }}>
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-text-charcoal)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, whiteSpace: 'nowrap' }}>
                      5 × 2ML
                    </span>
                    <span className="modal-divider-vertical"></span>
                    <span className="modal-price" style={{ fontSize: '1.15rem', fontWeight: 700, WebkitTextStroke: '0.2px currentColor', whiteSpace: 'nowrap' }}>
                      {getDisplayPrice(parseFloat(selectedVariant?.price?.amount || selectedProduct.priceRange?.minVariantPrice?.amount || 48))}
                    </span>
                    <span className="modal-divider-vertical"></span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                      AIGUA DE PERFUM
                    </span>
                    <span className="modal-divider-vertical"></span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-text-charcoal)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {DISCOVERY_SET_DETAILS[selectedProduct.id]?.selectionCode || (selectedProduct.id === 'mirall-prod-11' ? 'SELECTION 06 – 10' : 'SELECTION 01 – 05')}
                    </span>
                  </div>
                ) : (
                  <>
                    <span style={{ fontSize: '0.9rem', color: 'var(--color-text-charcoal)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                      {selectedProduct.volume || t.volumeSingle}
                    </span>
                    <span className="modal-divider-vertical"></span>
                    <span className="modal-price" style={{ fontSize: '1.2rem', fontWeight: 700, WebkitTextStroke: '0.2px currentColor' }}>
                      {getDisplayPrice(parseFloat(selectedVariant?.price?.amount || selectedProduct.priceRange?.minVariantPrice?.amount || 118))}
                    </span>
                    <span className="modal-divider-vertical"></span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {selectedProduct.concentration || 'Aigua de Perfum'}
                    </span>
                    <span className="modal-divider-vertical"></span>
                    <span style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '6px',
                      fontSize: '0.9rem',
                      color: 'var(--color-text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {t.pdpIntensity}
                      <span style={{ display: 'inline-flex', gap: '3px', marginLeft: '2px', alignItems: 'center' }}>
                        {Array.from({ length: 5 }).map((_, idx) => {
                          const isFilled = idx < getProductIntensity(selectedProduct.id);
                          return (
                            <span 
                              key={idx}
                              style={{
                                width: '7px',
                                height: '7px',
                                border: '1px solid var(--color-text-charcoal)',
                                backgroundColor: isFilled ? 'var(--color-text-charcoal)' : 'transparent',
                                display: 'inline-block'
                              }}
                            />
                          );
                        })}
                      </span>
                    </span>
                  </>
                )}
              </div>

              <p className="modal-short-desc" style={{ 
                fontFamily: "'Neue Haas Grotesk', var(--font-sans)", 
                fontWeight: 200, 
                fontStyle: 'normal', 
                fontSize: '1.05rem', 
                color: 'var(--color-text-charcoal)', 
                margin: '0 0 15px 0', 
                textAlign: 'left' 
              }}>
                {getProductFamilyLabel(selectedProduct, selectedLanguage)}
              </p>

              {/* Aura Section */}
              <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '15px', marginBottom: '15px' }}>
                <h4 style={{ 
                  fontFamily: "var(--font-display)", 
                  fontWeight: 700, 
                  fontSize: '0.95rem', 
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                  color: 'var(--color-text-charcoal)'
                }}>
                  AURA
                </h4>
                <p className="accordion-text" style={{ lineHeight: '1.65' }}>
                  {getTranslatedDescription(selectedProduct.id, selectedLanguage, selectedProduct.description)}
                </p>
              </div>

              {/* The Selection Section for Discovery Sets, or Notes Section for Single Fragrances */}
              <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '15px', marginBottom: '15px' }}>
                <h4 style={{ 
                  fontFamily: "var(--font-display)", 
                  fontWeight: 700, 
                  fontSize: '0.95rem', 
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '10px',
                  color: 'var(--color-text-charcoal)'
                }}>
                  {isModalDiscoverySet ? 'THE SELECTION' : t.pdpNotesHeading}
                </h4>
                {isModalDiscoverySet ? (
                  <div style={{ 
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}>
                    {(DISCOVERY_SET_DETAILS[selectedProduct.id]?.selectionItems || []).map((item) => {
                      const notesData = getTranslatedNotesData(item.productId, selectedLanguage);
                      const notesStr = notesData?.lines
                        ? notesData.lines.filter(Boolean).join(' · ')
                        : [notesData?.top, notesData?.heart, notesData?.base].filter(Boolean).join(' · ');
                      return (
                        <div key={item.productId} className="accordion-text" style={{ lineHeight: '1.65' }}>
                          <span style={{
                            fontFamily: "'Estilo Regular', 'Estilo', 'Estilo Pro', var(--font-display)",
                            fontWeight: 400,
                            fontSize: '0.88rem',
                            letterSpacing: '0.04em',
                            color: 'var(--color-text-charcoal)',
                            textTransform: 'uppercase'
                          }}>
                            <span className="fragrance-no-prefix">N<span className="fragrance-no-o">o</span></span> {item.num} · {item.name}
                          </span>
                          <span>
                            {' · '}{formatNoteText(notesStr)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  (() => {
                    const notesData = getTranslatedNotesData(selectedProduct.id, selectedLanguage);
                    if (notesData) {
                      return (
                        <div style={{ 
                          fontFamily: "'Neue Haas Grotesk', var(--font-sans)", 
                          fontWeight: 200, 
                          fontStyle: 'normal', 
                          fontSize: '0.92rem', 
                          lineHeight: '1.6', 
                          letterSpacing: '0.03em', 
                          color: 'var(--color-text-charcoal)',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}>
                          {notesData.top && <div>{formatNoteText(notesData.top)}</div>}
                          {notesData.heart && <div>{formatNoteText(notesData.heart)}</div>}
                          {notesData.base && <div>{formatNoteText(notesData.base)}</div>}
                        </div>
                      );
                    }
                    return (
                      <div style={{ 
                        fontFamily: "'Neue Haas Grotesk', var(--font-sans)", 
                        fontWeight: 200, 
                        fontStyle: 'normal', 
                        fontSize: '0.92rem', 
                        lineHeight: '1.6', 
                        letterSpacing: '0.03em', 
                        color: 'var(--color-text-charcoal)',
                        textAlign: 'left',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px'
                      }}>
                        <div>{formatNoteText(selectedProduct.notes?.top)}</div>
                        <div>{formatNoteText(selectedProduct.notes?.heart)}</div>
                        <div>{formatNoteText(selectedProduct.notes?.base)}</div>
                      </div>
                    );
                  })()
                )}
              </div>

              {/* Details Section for Discovery Sets */}
              {isModalDiscoverySet && (
                <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '15px', marginBottom: '15px' }}>
                  <h4 style={{ 
                    fontFamily: "var(--font-display)", 
                    fontWeight: 700, 
                    fontSize: '0.95rem', 
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginBottom: '10px',
                    color: 'var(--color-text-charcoal)'
                  }}>
                    DETAILS
                  </h4>
                  <p className="accordion-text" style={{ lineHeight: '1.65' }}>
                    {DISCOVERY_SET_DETAILS[selectedProduct.id]?.details?.[selectedLanguage] || DISCOVERY_SET_DETAILS[selectedProduct.id]?.details?.ENG || 'Five 2ml spray vials presented in a minimal MIRALL branded box. Includes a $20 redeemable credit toward your first full-size 30ml bottle.'}
                  </p>
                </div>
              )}

              {/* Purchase Details */}
              <div className="purchase-section" style={{ margin: '15px 0 20px 0', borderTop: '1px solid var(--color-border-subtle)', paddingTop: '15px' }}>
                {!isModalDiscoverySet && (
                  <div className="sample-selector-field sample-selector-pdp">
                    <label
                      className="sample-selector-label"
                      htmlFor="pdp-complimentary-sample"
                    >
                      COMPLIMENTARY 1ML SAMPLE
                    </label>
                    <select
                      id="pdp-complimentary-sample"
                      className="sample-select"
                      value={selectedSample}
                      onChange={(e) => setSelectedSample(e.target.value)}
                    >
                      <option value="">{SELECT_SAMPLE_LABEL}</option>
                      {SAMPLE_FRAGRANCE_OPTIONS.map((fragrance) => (
                        <option key={fragrance} value={fragrance}>
                          {fragrance}
                        </option>
                      ))}
                      <option value={NO_SAMPLE_VALUE}>{NO_SAMPLE_VALUE}</option>
                    </select>
                  </div>
                )}

                <div className="purchase-actions">
                  <div className="quantity-selector">
                    <button 
                      className="quantity-btn" 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="quantity-value">{quantity}</span>
                    <button 
                      className="quantity-btn" 
                      onClick={() => setQuantity(q => q + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  <button 
                    className="btn-primary" 
                    onClick={() => addToCart(selectedProduct, selectedVariant, quantity, selectedSample)}
                    disabled={!selectedVariant || !selectedVariant.availableForSale}
                  >
                    <span>
                      {selectedVariant?.availableForSale ? t.addToCart : t.outOfStock}
                    </span>
                  </button>
                </div>

                {/* Perks Lines */}
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '8px', 
                  fontSize: '0.85rem', 
                  color: 'var(--color-text-muted)',
                  fontFamily: "'Neue Haas Grotesk', var(--font-sans)",
                  fontWeight: 200,
                  marginTop: '15px',
                  alignItems: 'flex-start',
                  width: '100%',
                  textAlign: 'left'
                }}>
                  {(() => {
                    const linkInfo = getDiscoverySetLinkInfo(selectedProduct);
                    if (!linkInfo) return null;
                    return (
                      <button 
                        className="discovery-link-btn"
                        style={{ marginLeft: 0, padding: 0 }}
                        onClick={() => {
                          const setProd = products.find(p => p.id === linkInfo.targetId);
                          if (setProd) {
                            openProductDetails(setProd);
                          }
                        }}
                      >
                        {linkInfo.prefix}
                        <span style={{
                          textDecoration: 'underline',
                          textDecorationThickness: '1px',
                          textUnderlineOffset: '4px'
                        }}>
                          {linkInfo.linkLabel}
                        </span>
                      </button>
                    );
                  })()}

                  <div className="shipping-tooltip-container" style={{ cursor: 'pointer' }}>
                    <span>{t.pdpFreeShipping}</span>
                    <span className="shipping-tooltip-text">{t.pdpFreeShippingTooltip}</span>
                  </div>

                  {!isModalDiscoverySet && (
                    <div>
                      {t.pdpSamplePerk}
                    </div>
                  )}
                </div>
              </div>

              {/* Collapsible Accordion Sections (Ingredients) */}
              <div className="accordion-section-wrapper" style={{ marginTop: '10px', marginBottom: '35px' }}>
                <div className="accordion-item">
                  <button 
                    className="accordion-header"
                    onClick={() => setActiveAccordion(prev => ({ ...prev, olfactoryNotes: !prev.olfactoryNotes }))}
                  >
                    <span>{t.pdpIngredientsHeading}</span>
                    <span className="accordion-icon">
                      {activeAccordion.olfactoryNotes ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  {activeAccordion.olfactoryNotes && (
                    <div className="accordion-content animate-fade-in">
                      {isModalDiscoverySet ? (
                        <div className="accordion-notes-details-list">
                          {(DISCOVERY_SET_DETAILS[selectedProduct.id]?.selectionItems || []).map((item) => {
                            const matchedProd = products.find(p => p.id === item.productId);
                            const inciText = matchedProd?.inciIngredients || item.inciIngredients || '';
                            return (
                              <div className="accordion-note-detail-item" key={item.productId}>
                                <h5 className="accordion-note-title" style={{ marginBottom: '6px' }}>
                                  <span className="fragrance-no-prefix">N<span className="fragrance-no-o">o</span></span> {item.num} - {item.name}
                                </h5>
                                <p className="accordion-note-desc" style={{ 
                                  fontSize: '0.8rem', 
                                  letterSpacing: '0.03em', 
                                  lineHeight: '1.5',
                                  textTransform: 'uppercase',
                                  color: 'var(--color-text-muted)',
                                  fontFamily: "'Neue Haas Grotesk', var(--font-sans)",
                                  fontWeight: 200
                                }}>
                                  {inciText}
                                </p>
                              </div>
                            );
                          })}
                          <p style={{ 
                            marginTop: '6px', 
                            fontSize: '0.78rem', 
                            lineHeight: '1.4',
                            color: 'var(--color-text-muted)',
                            fontFamily: "'Neue Haas Grotesk', var(--font-sans)",
                            fontWeight: 200,
                            fontStyle: 'italic',
                            textAlign: 'left'
                          }}>
                            {t.pdpFormulaNote}
                          </p>
                        </div>
                      ) : (
                        <div className="accordion-notes-details-list">
                          {getTranslatedHighlights(selectedProduct.id, selectedLanguage).map((highlight) => {
                            const isExpanded = !!expandedNotes[highlight.id];
                            const firstSentence = getFirstSentence(highlight.desc);
                            return (
                              <div className="accordion-note-detail-item" key={highlight.id}>
                                <h5 className="accordion-note-title">{highlight.title}</h5>
                                <p className="accordion-note-desc">
                                  {isExpanded ? highlight.desc : firstSentence}
                                </p>
                                <button 
                                  className="accordion-show-more-btn"
                                  style={{ marginLeft: 0, marginTop: '4px' }}
                                  onClick={() => toggleNoteExpanded(highlight.id)}
                                >
                                  {isExpanded ? t.pdpShowLess : t.pdpShowMore}
                                </button>
                              </div>
                            );
                          })}

                          {/* Last item: See all ingredients (INCI chemical list) */}
                          <div className="accordion-note-detail-item see-all-ingredients-item" style={{ marginTop: '20px', borderTop: '1px solid var(--color-border-subtle)', paddingTop: '15px', width: '100%', alignItems: 'stretch' }}>
                            <div 
                              className="see-all-ingredients-header"
                              style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center', 
                                cursor: 'pointer' 
                              }}
                              onClick={() => toggleNoteExpanded('see-all')}
                            >
                              <h5 
                                className="accordion-note-title" 
                                style={{ 
                                  margin: 0,
                                  textDecoration: 'underline'
                                }}
                              >
                                {t.pdpSeeAll}
                              </h5>
                              <span className="accordion-icon">
                                {expandedNotes['see-all'] ? <Minus size={14} /> : <Plus size={14} />}
                              </span>
                            </div>
                            {expandedNotes['see-all'] && (
                              <div style={{ marginTop: '8px' }}>
                                <p className="accordion-note-desc" style={{ 
                                  fontSize: '0.8rem', 
                                  letterSpacing: '0.03em', 
                                  lineHeight: '1.5',
                                  textTransform: 'uppercase',
                                  color: 'var(--color-text-muted)',
                                  fontFamily: "'Neue Haas Grotesk', var(--font-sans)",
                                  fontWeight: 200
                                }}>
                                  {selectedProduct.inciIngredients || "ALCOHOL DENAT., PARFUM (FRAGRANCE), WATER, LIMONENE, LINALOOL, CITRONELLOL, GERANIOL, COUMARIN, CITRAL"}
                                </p>
                                <p style={{ 
                                  marginTop: '10px', 
                                  fontSize: '0.78rem', 
                                  lineHeight: '1.4',
                                  color: 'var(--color-text-muted)',
                                  fontFamily: "'Neue Haas Grotesk', var(--font-sans)",
                                  fontWeight: 200,
                                  fontStyle: 'italic',
                                  textAlign: 'left'
                                }}>
                                  {t.pdpFormulaNote}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Collapsible Accordion Section: Customer Impressions */}
                <CustomerImpressions
                  product={selectedProduct}
                  selectedVariant={selectedVariant}
                  isOpen={activeAccordion.customerImpressions}
                  onToggle={() =>
                    setActiveAccordion(prev => ({
                      ...prev,
                      customerImpressions: !prev.customerImpressions
                    }))
                  }
                  t={t}
                  selectedLanguage={selectedLanguage}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
       * CART SIDE DRAWER
       * ------------------------------------------------------------- */}
      {cartOpen && (
        <div className="cart-drawer-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3 className="cart-title">{t.bagTitle} ({cartCount})</h3>
              <button className="cart-close-btn" onClick={() => setCartOpen(false)} aria-label="Close cart">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="cart-items-container">
              {cart.length === 0 ? (
                <p className="cart-empty-message">{t.bagEmpty}</p>
              ) : (
                cart.map((item) => {
                  const itemKey = getCartItemKey(item);
                  const itemPrice = parseFloat(item.variant.price?.amount || item.variant.price || 0);
                  const fallbackImg = getFallbackImage(item.product.id, 0);
                  const isDiscovery = isDiscoverySetProduct(item.product);
                  const rawVariantTitle = (item.variant?.title || '').trim();
                  const variantSizeLabel =
                    !rawVariantTitle || rawVariantTitle.toLowerCase() === 'default title'
                      ? (item.product.volume || '30ml')
                      : rawVariantTitle;
                  const cartItemMeta = isDiscovery
                    ? '5 × 2 ml · Aigua de Perfum'
                    : `${variantSizeLabel} · Aigua de Perfum`;

                  return (
                    <div key={itemKey} className="cart-item">
                      <div className="cart-item-image-wrapper">
                        <SafeImage 
                          src={item.product.images?.[0]?.url} 
                          fallback={fallbackImg} 
                          alt={item.product.title} 
                          className="cart-item-image" 
                        />
                      </div>
                      
                      <div className="cart-item-details">
                        <div className="cart-item-header">
                          <h4 className="cart-item-title">{renderProductTitle(item.product.title)}</h4>
                          <button 
                            className="cart-item-remove-btn"
                            onClick={() => removeFromCart(item)}
                            aria-label="Remove item"
                          >
                            <X size={14} />
                          </button>
                        </div>
                        
                        <p className="cart-item-meta">{cartItemMeta}</p>
                        
                        <div className="cart-item-footer">
                          <div className="cart-item-quantity">
                            <button 
                              className="cart-item-quantity-btn"
                              onClick={() => updateCartQty(item, item.quantity - 1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="cart-item-quantity-value">{item.quantity}</span>
                            <button 
                              className="cart-item-quantity-btn"
                              onClick={() => updateCartQty(item, item.quantity + 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          
                          <span className="cart-item-price">
                            {getDisplayPrice(itemPrice * item.quantity)}
                          </span>
                        </div>

                        {!isDiscovery && (
                          <div className="sample-selector-field sample-selector-cart">
                            <label
                              className="sample-selector-label"
                              htmlFor={`cart-sample-${itemKey}`}
                            >
                              COMPLIMENTARY 1ML SAMPLE
                            </label>
                            <select
                              id={`cart-sample-${itemKey}`}
                              className="sample-select sample-select-cart"
                              value={item.sample || ''}
                              onChange={(e) => updateCartItemSample(item, e.target.value)}
                            >
                              <option value="">{SELECT_SAMPLE_LABEL}</option>
                              {SAMPLE_FRAGRANCE_OPTIONS.map((fragrance) => (
                                <option key={fragrance} value={fragrance}>
                                  {fragrance}
                                </option>
                              ))}
                              <option value={NO_SAMPLE_VALUE}>{NO_SAMPLE_VALUE}</option>
                            </select>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-subtotal-row">
                  <span className="cart-subtotal-label">{t.subtotal}</span>
                  <span className="cart-subtotal-amount">
                    {selectedCurrency === 'USD' ? `$${cartTotal}` : `€${cartTotal}`}
                  </span>
                </div>
                <p className="cart-shipping-note">{t.checkoutShipping}</p>
                <button className="btn-primary cart-checkout-btn" onClick={handleCheckout}>
                  <span>{t.checkoutBtn}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
       * MOCK CHECKOUT SUCCESS OVERLAY
       * ------------------------------------------------------------- */}
      {checkoutSuccess && (
        <div className="success-overlay">
          <div className="success-container animate-fade-in">
            <span className="success-logo">MIRALL</span>
            <div className="success-icon-wrapper">
              <CheckCircle size={64} strokeWidth={1} />
            </div>
            <h2 className="success-title">{t.successTitle}</h2>
            <p className="success-text">
              {t.successText}
            </p>
            <button className="btn-primary" onClick={() => setCheckoutSuccess(false)}>
              <span>{t.successBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
       * LEFT SLIDING MENU DRAWER
       * ------------------------------------------------------------- */}
      {menuOpen && (
        <div className="menu-drawer-overlay" onClick={() => setMenuOpen(false)}>
          <div className="menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="menu-header">
              <button className="menu-close-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>
            
            <nav className="menu-nav">
              {/* Primary Group */}
              <span 
                className="menu-nav-link-primary" 
                onClick={() => { 
                  navigateToPage('feminine'); 
                  setMenuOpen(false); 
                  setSelectedProduct(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' }); 
                }}
              >
                {t.menuFeminine}
              </span>
              <span 
                className="menu-nav-link-primary" 
                onClick={() => { 
                  navigateToPage('masculine'); 
                  setMenuOpen(false); 
                  setSelectedProduct(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' }); 
                }}
              >
                {t.menuMasculine}
              </span>
              
              {/* Grey Wave Section Divider from drawing.svg */}
              <div className="menu-wave-divider" aria-hidden="true">
                <svg viewBox="64 382 291 9" fill="none" xmlns="http://www.w3.org/2000/svg" className="wave-divider-svg">
                  <path 
                    d="M64.78,383.39s5.24,5.79,12.05,5.79M76.83,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M100.93,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M125.02,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M149.12,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M173.22,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M197.31,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M221.41,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M245.51,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M269.6,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M293.7,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M317.8,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M341.89,389.17c6.81,0,12.05-5.79,12.05-5.79" 
                    stroke="currentColor" 
                    strokeWidth="1.3" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                </svg>
              </div>
              
              {/* Secondary Group */}
              <span 
                className="menu-nav-link-secondary" 
                onClick={() => { 
                  navigateToPage('store'); 
                  setMenuOpen(false); 
                  setSelectedProduct(null); 
                  window.scrollTo({ top: 0, behavior: 'smooth' }); 
                }}
              >
                {t.menuStore}
              </span>
              <span 
                className="menu-nav-link-secondary" 
                onClick={() => { 
                  navigateToPage('our-story'); 
                  setMenuOpen(false); 
                  setSelectedProduct(null); 
                  window.scrollTo({ top: 0, behavior: 'smooth' }); 
                }}
              >
                {t.menuOurStory || t.menuAbout || "OUR STORY"}
              </span>
              <span 
                className="menu-nav-link-secondary" 
                onClick={() => { 
                  navigateToPage('contact'); 
                  setMenuOpen(false); 
                  setSelectedProduct(null); 
                  window.scrollTo({ top: 0, behavior: 'smooth' }); 
                }}
              >
                {t.menuContact}
              </span>
            </nav>
            
            {/* Wave Divider before Footer from drawing.svg */}
            <div className="menu-wave-divider-footer" aria-hidden="true">
              <svg viewBox="64 382 291 9" fill="none" xmlns="http://www.w3.org/2000/svg" className="wave-divider-svg">
                <path 
                  d="M64.78,383.39s5.24,5.79,12.05,5.79M76.83,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M100.93,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M125.02,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M149.12,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M173.22,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M197.31,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M221.41,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M245.51,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M269.6,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M293.7,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M317.8,389.17c6.81,0,12.05-5.79,12.05-5.79,0,0,5.24,5.79,12.05,5.79M341.89,389.17c6.81,0,12.05-5.79,12.05-5.79" 
                  stroke="currentColor" 
                  strokeWidth="1.3" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>
            
            <div className="menu-footer">
              {/* Language Selection */}
              <div className="menu-footer-row">
                <span className="menu-footer-label">{t.menuLang}</span>
                <div className="menu-footer-options">
                  <span 
                    className={`menu-footer-opt ${selectedLanguage === 'ENG' ? 'active' : ''}`}
                    onClick={() => setSelectedLanguage('ENG')}
                  >
                    ENG
                  </span>
                  <span className="menu-footer-sep">/</span>
                  <span 
                    className={`menu-footer-opt ${selectedLanguage === 'CAT' ? 'active' : ''}`}
                    onClick={() => setSelectedLanguage('CAT')}
                  >
                    CAT
                  </span>
                  <span className="menu-footer-sep">/</span>
                  <span 
                    className={`menu-footer-opt ${selectedLanguage === 'ESP' ? 'active' : ''}`}
                    onClick={() => setSelectedLanguage('ESP')}
                  >
                    ESP
                  </span>
                  <span className="menu-footer-sep">/</span>
                  <span 
                    className={`menu-footer-opt ${selectedLanguage === 'FRA' ? 'active' : ''}`}
                    onClick={() => setSelectedLanguage('FRA')}
                  >
                    FRA
                  </span>
                </div>
              </div>
              
              {/* Currency Selection */}
              <div className="menu-footer-row">
                <span className="menu-footer-label">{t.menuCurr}</span>
                <div className="menu-footer-options">
                  <span 
                    className={`menu-footer-opt ${selectedCurrency === 'USD' ? 'active' : ''}`}
                    onClick={() => setSelectedCurrency('USD')}
                  >
                    USD ($)
                  </span>
                  {SHOW_EUR_OPTION && (
                    <>
                      <span className="menu-footer-sep">/</span>
                      <span 
                        className={`menu-footer-opt ${selectedCurrency === 'EUR' ? 'active' : ''}`}
                        onClick={() => setSelectedCurrency('EUR')}
                      >
                        EUR (€)
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SVG Clip Path definitions for wave shapes */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id="hero-wave-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0 L 1,0 L 1,0.92 C 0.88,0.99 0.78,0.99 0.66,0.92 C 0.54,0.99 0.44,0.99 0.33,0.92 C 0.21,0.99 0.11,0.99 0,0.92 Z" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default App;
