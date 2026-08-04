import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Heart, 
  Share2, 
  Download, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  SlidersHorizontal, 
  ArrowUp,
  ArrowRight,
  Maximize2,
  Calendar,
  MapPin,
  Tag,
  Camera,
  Info,
  Play,
  Pause,
  Grid,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useStone } from '../context/StoneContext';
import { useNavigate, useLocation } from 'react-router';
import { GALLERY_IMAGES, GalleryImage } from '../data/galleryData';
// @ts-ignore
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

const CATEGORIES = [
  "All",
  "Factory",
  "Machines",
  "Mines",
  "Production",
  "Marble",
  "Granite",
  "Sandstone",
  "Warehouse",
  "Finished Products",
  "Projects"
];

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.94 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      delay: (i % 5) * 0.08,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};

export default function GalleryPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState("All");
  const [isGridTransitioning, setIsGridTransitioning] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [visibleCount, setVisibleCount] = useState(10);
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [slideshowIndex, setSlideshowIndex] = useState(0);
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  // Synchronize activeCategory with URL query parameter ?category=...
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (catParam) {
      const match = CATEGORIES.find(c => c.toLowerCase() === catParam.toLowerCase());
      if (match) {
        setActiveCategory(match);
      }
    }
  }, [location.search]);

  // Load favorites from local storage
  useEffect(() => {
    const saved = localStorage.getItem('gallery_favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
    // Simulate loading screen
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Back to top listener
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Slideshow Featured Highlight Loop
  const featuredImages = useMemo(() => {
    return GALLERY_IMAGES.filter(img => img.popularScore >= 95);
  }, []);

  useEffect(() => {
    if (!slideshowPlaying || featuredImages.length === 0) return;
    const interval = setInterval(() => {
      setSlideshowIndex(prev => (prev + 1) % featuredImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [slideshowPlaying, featuredImages]);

  // Handle Favorites toggle
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter(fId => fId !== id);
      showToast("Removed from favorites");
    } else {
      updated = [...favorites, id];
      showToast("Added to favorites");
    }
    setFavorites(updated);
    localStorage.setItem('gallery_favorites', JSON.stringify(updated));
  };

  // Toast alert triggers
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      } else if (e.key === 'ArrowRight') {
        handleNextImage();
      } else if (e.key === 'ArrowLeft') {
        handlePrevImage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: GALLERY_IMAGES.length };
    CATEGORIES.forEach(cat => {
      if (cat !== "All") counts[cat] = 0;
    });

    GALLERY_IMAGES.forEach(img => {
      CATEGORIES.forEach(cat => {
        if (cat === "All") return;
        
        let matches = false;
        if (cat === "Mines") {
          matches = img.category === "Quarries & Mines";
        } else if (cat === "Marble") {
          matches = img.category === "Natural Stone" && (
            img.title.toLowerCase().includes('marble') || 
            img.description.toLowerCase().includes('marble') ||
            img.tags.includes('marble')
          );
        } else if (cat === "Granite") {
          matches = img.category === "Natural Stone" && (
            img.title.toLowerCase().includes('granite') || 
            img.description.toLowerCase().includes('granite') ||
            img.tags.includes('granite')
          );
        } else if (cat === "Sandstone") {
          matches = img.title.toLowerCase().includes('sandstone') || img.tags.includes('sandstone');
        } else {
          matches = img.category === cat;
        }

        if (matches) {
          counts[cat] = (counts[cat] || 0) + 1;
        }
      });
    });
    return counts;
  }, []);

  // Filter and Sort calculations
  const filteredAndSortedImages = useMemo(() => {
    let result = GALLERY_IMAGES.filter(img => {
      let matchesCategory = false;
      if (activeCategory === "All") {
        matchesCategory = true;
      } else if (activeCategory === "Mines") {
        matchesCategory = img.category === "Quarries & Mines";
      } else if (activeCategory === "Marble") {
        matchesCategory = img.category === "Natural Stone" && (
          img.title.toLowerCase().includes('marble') || 
          img.description.toLowerCase().includes('marble') ||
          img.tags.includes('marble')
        );
      } else if (activeCategory === "Granite") {
        matchesCategory = img.category === "Natural Stone" && (
          img.title.toLowerCase().includes('granite') || 
          img.description.toLowerCase().includes('granite') ||
          img.tags.includes('granite')
        );
      } else if (activeCategory === "Sandstone") {
        matchesCategory = img.title.toLowerCase().includes('sandstone') || img.tags.includes('sandstone');
      } else {
        matchesCategory = img.category === activeCategory;
      }

      const matchesSearch = 
        img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        img.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        img.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        img.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });

    if (sortBy === "newest") {
      result.sort((a, b) => b.date.localeCompare(a.date));
    } else if (sortBy === "oldest") {
      result.sort((a, b) => a.date.localeCompare(b.date));
    } else if (sortBy === "popular") {
      result.sort((a, b) => b.popularScore - a.popularScore);
    } else if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  // Paginated/Sliced images for Infinite scroll / Load more
  const visibleImages = useMemo(() => {
    return filteredAndSortedImages.slice(0, visibleCount);
  }, [filteredAndSortedImages, visibleCount]);

  const hasMore = visibleImages.length < filteredAndSortedImages.length;

  const sentinelRef = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 12);
      setIsLoading(false);
    }, 350);
  }, []);

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          loadMore();
        }
      },
      { rootMargin: '300px' }
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observer.observe(currentSentinel);
    }

    return () => {
      if (currentSentinel) {
        observer.unobserve(currentSentinel);
      }
    };
  }, [hasMore, isLoading, loadMore]);

  const handleCategoryChange = (category: string) => {
    setIsGridTransitioning(true);
    setTimeout(() => {
      setActiveCategory(category);
      setVisibleCount(10); // reset page count
      setIsGridTransitioning(false);
    }, 250);
  };

  const handleNextImage = () => {
    if (!selectedImage) return;
    const currentIndex = filteredAndSortedImages.findIndex(img => img.id === selectedImage.id);
    if (currentIndex !== -1 && currentIndex < filteredAndSortedImages.length - 1) {
      setSelectedImage(filteredAndSortedImages[currentIndex + 1]);
    } else {
      setSelectedImage(filteredAndSortedImages[0]);
    }
  };

  const handlePrevImage = () => {
    if (!selectedImage) return;
    const currentIndex = filteredAndSortedImages.findIndex(img => img.id === selectedImage.id);
    if (currentIndex !== -1 && currentIndex > 0) {
      setSelectedImage(filteredAndSortedImages[currentIndex - 1]);
    } else {
      setSelectedImage(filteredAndSortedImages[filteredAndSortedImages.length - 1]);
    }
  };

  const handleShare = (image: GalleryImage, e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/gallery?image=${image.id}`;
    navigator.clipboard.writeText(shareUrl);
    showToast("Share link copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 transition-colors duration-300 font-sans-luxury selection:bg-[#B68D5A]/30 selection:text-[#B68D5A] overflow-x-hidden relative">
      {/* Decorative blurred background circles */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] rounded-full bg-[#B68D5A]/5 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-10 w-[600px] h-[600px] rounded-full bg-gray-100 blur-[130px] pointer-events-none z-0" />
      
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(182,141,90,0.03)_0%,transparent_70%)] pointer-events-none z-0" />
      
      {/* Soft noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:24px_24px] z-0" />
      
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-[#8B6B4A] text-white rounded-full shadow-2xl border border-[#C7A16A]/30 text-xs font-bold tracking-widest uppercase flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#C7A16A]" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Projects Hero Banner */}
      <section 
        ref={heroRef}
        className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 mb-6 relative overflow-hidden"
      >
        <div 
          className="relative w-full h-[420px] md:h-[500px] lg:h-[550px] rounded-[28px] md:rounded-[36px] overflow-hidden bg-[#0E0E0E] flex flex-col items-center justify-center text-center px-6"
        >
          {/* Parallax Background Image */}
          <motion.div 
            style={{ y: bgY }}
            className="absolute inset-0 w-full h-[120%] -top-[10%] pointer-events-none"
          >
            <motion.img
              src="granite/main9.jpeg"
              alt="Sabu Granite Manufacturing & Production Project"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, ease: "easeOut" }}
              className="w-full h-full object-cover opacity-95 select-none"
              style={{ objectFit: 'cover' }}
            />
          </motion.div>

          {/* Premium Multiple Overlay Layers */}
          {/* Layer 1: Dark base gradient */}
          <div className="absolute inset-0  to-transparent pointer-events-none z-10" />
          
          {/* Layer 2: Top fade overlay */}
          <div className="absolute inset-0  pointer-events-none z-10" />
          
          {/* Layer 3: Soft vignette around edges */}
          <div className="absolute inset-0  pointer-events-none z-10" />
          
          {/* Layer 4: Subtle warm tint */}
          <div className="absolute inset-0  pointer-events-none z-10" />

          {/* Subtle animated Noise texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] z-10" />

          {/* Large blurred gradient circles for warm luxury depth */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#B68D5A]/10 blur-[120px] pointer-events-none z-10" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-black/40 blur-[100px] pointer-events-none z-10" />

          {/* Soft floating particle elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0.1, 
                  y: Math.random() * 300 + 100, 
                  x: Math.random() * 800 - 400,
                  scale: Math.random() * 0.5 + 0.5 
                }}
                animate={{ 
                  y: [null, -100], 
                  opacity: [0.1, 0.4, 0] 
                }}
                transition={{ 
                  duration: Math.random() * 12 + 8, 
                  repeat: Infinity, 
                  ease: "linear",
                  delay: i * 1.5
                }}
                className="absolute left-1/2 bottom-0 w-2.5 h-2.5 rounded-full bg-[#D8B98A]/35 blur-[1px]"
              />
            ))}
          </div>

          {/* Top-Left Glassmorphic Breadcrumb */}
          <div className="absolute top-8 left-8 z-20 hidden sm:block">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 dark:bg-black/25 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase font-bold tracking-widest leading-none shadow-md">
              <span className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={() => navigate('/')}>Home</span>
              <ChevronRight className="w-3 h-3 text-[#B68D5A] opacity-80" />
              <span className="text-[#D8B98A]">Projects</span>
            </div>
          </div>

          {/* Centered Content with Scroll Transform */}
          <motion.div 
            style={{ y: textY, opacity: textOpacity }}
            className="relative z-20 flex flex-col items-center justify-center max-w-3xl space-y-6"
          >
            {/* Main Heading with blur reveal */}
            <motion.h1
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="gotu-regular font-gotu text-[38px] sm:text-[56px] lg:text-[72px] text-white tracking-tight leading-none [text-shadow:0_4px_16px_rgba(0,0,0,0.6)]"
            >
              साबू ग्रेनाइट
            </motion.h1>

            {/* Subtitle */}
        

            {/* Glassmorphic Pill CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="pt-2"
            >
              <button 
                onClick={() => {
                  const target = document.getElementById('gallery-control-bar');
                  if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="group relative px-7 py-3 rounded-full bg-white/10 dark:bg-black/30 backdrop-blur-md border border-white/25 text-white hover:text-black font-semibold text-xs tracking-widest uppercase transition-all duration-300 overflow-hidden shadow-lg hover:shadow-[#B68D5A]/25 flex items-center gap-2 hover:-translate-y-0.5"
              >
                {/* Hover white slide-up backdrop */}
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
                <span className="relative z-10 flex items-center gap-2">
                  Explore Projects
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
            </motion.div>
          </motion.div>

          {/* Bottom Transition - Elegant Curved Bottom SVG Divider */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-8 sm:h-12 md:h-16 text-white fill-current">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,18,83,26.16,149.77,45.74,219.09,56.3,289.31,56.44Z"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Main Gallery Control Bar & Filter Bar */}
      <section id="gallery-control-bar" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sticky top-20 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200/80">
        <div className="flex flex-col gap-6">
          {/* Top Controls: Search and Sort */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between w-full">
            {/* Search input */}
            <div className="relative w-full md:max-w-md group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#B68D5A] transition-colors" />
              <input
                type="text"
                placeholder="Search stone type, area, tags..."
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(10); // reset page count
                }}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-xs focus:border-[#B68D5A] focus:outline-none focus:ring-1 focus:ring-[#B68D5A]/50 transition-all font-medium text-gray-900 placeholder:text-gray-400 focus:bg-white"
              />
            </div>

            {/* Sorting controls */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 flex items-center gap-1.5 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#B68D5A]" /> Sort By
              </span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-xs focus:border-[#B68D5A] focus:outline-none transition-all font-semibold text-gray-900 cursor-pointer"
              >
                <option value="newest" className="bg-white">Newest First</option>
                <option value="oldest" className="bg-white">Oldest First</option>
                <option value="popular" className="bg-white">Popularity</option>
                <option value="title" className="bg-white">Title (A-Z)</option>
              </select>
              <div className="px-3.5 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-[11px] font-mono text-[#B68D5A] font-bold">
                {filteredAndSortedImages.length} Matches
              </div>
            </div>
          </div>

          {/* Filter Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 w-full">
            {CATEGORIES.map(category => {
              const active = activeCategory === category;
              const count = categoryCounts[category] || 0;
              if (category !== "All" && count === 0) return null; // skip empty categories

              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-300 flex items-center gap-1.5 ${
                    active 
                      ? 'text-white' 
                      : 'bg-gray-100 border border-gray-200 text-gray-700 hover:border-[#B68D5A] hover:text-black'
                  }`}
                >
                  {/* Dynamic background slider using Framer Motion */}
                  {active && (
                    <motion.div
                      layoutId="activeFilterBg"
                      className="absolute inset-0 bg-[#B68D5A] rounded-full z-0 shadow-lg shadow-[#B68D5A]/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span className={`relative z-10 text-[9px] px-1.5 py-0.5 rounded-full font-mono ${
                    active ? 'bg-black/30 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid Empty State */}
      {filteredAndSortedImages.length === 0 && (
        <section className="max-w-xl mx-auto py-24 px-4 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#8B6B4A]/10 text-[#8B6B4A] flex items-center justify-center mx-auto">
            <Info className="w-10 h-10" />
          </div>
          <h3 className="font-serif-luxury text-2xl font-bold">No Gallery Slabs Found</h3>
          <p className="text-sm text-gray-500">
            We couldn't find any image matching "{searchQuery}" under category "{activeCategory}". Try adjusting your filters or typing another keyword.
          </p>
          <button
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="px-6 py-2.5 rounded-xl bg-[#8B6B4A] text-white text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all"
          >
            Reset Filters
          </button>
        </section>
      )}

     {/* Masonry Columns Layout */}
      <section className="max-w-[1600px] mx-auto pt-8 pb-[80px] px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          animate={{ opacity: isGridTransitioning ? 0 : 1 }}
          transition={{ duration: 0.25 }}
        >
          <ResponsiveMasonry
            columnsCountBreakPoints={{ 350: 1, 640: 2, 768: 3, 1024: 4, 1600: 5 }}
          >
            <Masonry gutter="22px">
              {visibleImages.map((image, index) => {
                return (
                  <motion.div
                    key={image.id}
                    custom={index}
                    /* FIX 1: Remove whileInView and viewport. Use standard animate for when the item mounts into the DOM. */
                    initial="hidden"
                    animate="visible"
                    /* Stagger the animation of newly loaded items so they don't block the main thread */
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { 
                        opacity: 1, 
                        y: 0,
                        transition: { duration: 0.4, delay: (index % 10) * 0.05 } 
                      }
                    }}
                    onClick={() => setSelectedImage(image)}
                    /* FIX 2: Added 'transform-gpu' and 'will-change-transform' to offload rendering to the GPU */
                    className="relative rounded-[24px] overflow-hidden bg-white border border-gray-200/80 hover:border-[#B68D5A]/50 shadow-md hover:shadow-[0_20px_50px_rgba(182,141,90,0.18)] transition-all duration-500 cursor-pointer flex flex-col group cursor-zoom-in transform-gpu will-change-transform"
                  >
                    {/* FIX 3: Add a relative container with a minimum height to prevent severe layout shifting while lazy loading */}
                    <div className="relative overflow-hidden w-full bg-gray-100 min-h-[200px]">
                      <img
                        src={image.src}
                        alt={image.title}
                        loading="lazy"
                        /* FIX 4: Use 'transform' instead of 'scale' for hardware acceleration */
                        className="w-full h-auto object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-105 group-hover:brightness-105 transform-gpu"
                        /* Optional but highly recommended: If your data provides it, add aspect ratio or width/height */
                        // width={image.width} 
                        // height={image.height}
                      />
                      
                      <div className="absolute inset-0 border border-transparent group-hover:border-[#B68D5A]/30 transition-colors duration-500 pointer-events-none z-10" />

                      {/* Top card bar: share button */}
                      <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                        <button
                          onClick={(e) => handleShare(image, e)}
                          className="p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white hover:text-[#D8B98A] backdrop-blur-md border border-white/25 transition-all shadow-md z-30"
                          title="Share Image Link"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </Masonry>
          </ResponsiveMasonry>
        </motion.div>
      </section>

      {/* Infinite Scroll Sentinel & Loader */}
      <div ref={sentinelRef} className="w-full h-12 flex items-center justify-center py-10 relative z-20">
        {isLoading && (
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-[#B68D5A] animate-pulse">
            <div className="w-5 h-5 border-2 border-[#B68D5A] border-t-transparent rounded-full animate-spin" />
            <span>Loading Masterpieces...</span>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between"
          >
            {/* Top Bar controls */}
            <div className="w-full px-6 py-4 flex items-center justify-between border-b border-white/5 z-10 bg-gradient-to-b from-black via-black/40 to-transparent">
              <div className="text-white">
                <span className="text-[10px] uppercase text-[#C7A16A] tracking-[0.2em] font-bold block">
                  {selectedImage.category} • {selectedImage.location}
                </span>
                <span className="font-serif-luxury text-xl font-semibold leading-tight">{selectedImage.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => handleShare(selectedImage, e)}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
                  title="Copy link"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <a
                  href={selectedImage.src}
                  download={selectedImage.title}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors flex items-center justify-center"
                  title="Download Image"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-3 rounded-xl bg-white/15 hover:bg-white/20 text-white transition-colors border border-white/20"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Image View Port */}
            <div className="relative flex-grow flex items-center justify-center p-4">
              {/* Prev Button */}
              <button
                onClick={handlePrevImage}
                className="absolute left-6 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/5 hover:border-white/20 transition-all z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.img
                key={selectedImage.id}
                src={selectedImage.src}
                alt={selectedImage.title}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="max-h-[75vh] max-w-[85vw] object-contain rounded-xl shadow-2xl"
              />

              {/* Next Button */}
              <button
                onClick={handleNextImage}
                className="absolute right-6 p-4 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/5 hover:border-white/20 transition-all z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Metadata detail drawer */}
            <div className="w-full px-6 py-5 border-t border-white/5 bg-black/60 text-white flex flex-col md:flex-row gap-6 md:gap-12 justify-between items-start">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#C7A16A]" /> Description
                </span>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-24 right-6 z-40 p-4 rounded-full bg-white text-[#B68D5A] border border-gray-200 shadow-2xl hover:-translate-y-1.5 hover:bg-[#B68D5A] hover:text-white transition-all duration-300 backdrop-blur-md"
            title="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
