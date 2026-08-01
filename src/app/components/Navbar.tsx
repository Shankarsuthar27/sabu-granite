
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useStone } from '../context/StoneContext';
import { STONE_CATEGORIES } from '../data/stoneData';
import {
  Menu,
  X,
  Search,
  User,
  Heart,
  Home as HomeIcon,
  Grid2X2,
  Briefcase,
  Users,
  Mail,
  ChevronDown,
  Sun,
  Moon,
  Package,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const {
    darkMode,
    toggleDarkMode,
    sampleCart,
    setIsSearchOpen,
    setIsConsultationModalOpen
  } = useStone();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Primary navigation links for center navbar
  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Collections", path: "/products", hasMegaMenu: true },
    { label: "Gallery", path: "/gallery", hasDropdown: true },
    { label: "Products", path: "/products" },
    { label: "Services", path: "/#services", hash: "services" },
    { label: "About", path: "/#about", hash: "about" },
    { label: "Contact", path: "/#contact", hash: "contact" },
    { label: "Admin", path: "/admin" },
  ];

  // Mobile menu items
  const mobileMenuItems = [
    { label: "Home", icon: <HomeIcon className="w-4 h-4 text-[#C8A96A]" />, path: "/" },
    {
      label: "Collections",
      icon: <Grid2X2 className="w-4 h-4 text-[#C8A96A]" />,
      path: "/products",
      submenu: [
        { label: "All Products", path: "/products" },
        { label: "Red Granite", path: "/products?category=Red+granite" },
        { label: "Wall Tiles", path: "/products?category=Wall+Tiles" },
        { label: "Granite Slabs", path: "/products?category=Granite" },
        { label: "Marble Slabs", path: "/products?category=Marble" },
      ],
    },
    {
      label: "Stone Gallery",
      icon: <Briefcase className="w-4 h-4 text-[#C8A96A]" />,
      path: "/gallery",
      submenu: [
        { label: "All Gallery Slabs", path: "/gallery" },
        { label: "Mines & Mining", path: "/gallery?category=Mines" },
        { label: "Factory Operations", path: "/gallery?category=Factory" },
        { label: "Machines & Saws", path: "/gallery?category=Machines" },
        { label: "Finished Projects", path: "/gallery?category=Projects" },
      ],
    },
    { label: "Services", icon: <Users className="w-4 h-4 text-[#C8A96A]" />, path: "/#services", hash: "services" },
    { label: "Contact Us", icon: <Mail className="w-4 h-4 text-[#C8A96A]" />, path: "/#contact", hash: "contact" },
    { label: "Admin Panel", icon: <User className="w-4 h-4 text-[#C8A96A]" />, path: "/admin" },
  ];

  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleNavClick = (path: string, hash?: string) => {
    setIsOpen(false);
    setActiveDropdown(null);
    if (hash) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      } else {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
    }
  };

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Compact White Floating Glass Navbar (Max width 1400px, 52-58px Height) ── */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[92%] max-w-[1400px] ${
          scrolled ? "mt-2" : "mt-3.5"
        }`}
      >
        <nav
          className={`
            w-full flex items-center justify-between select-none rounded-full transition-all duration-300
            ${scrolled
              ? "h-[50px] px-5 sm:px-6 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-lg border border-gray-200/90 dark:border-white/10 shadow-md"
              : "h-[58px] px-5 sm:px-7 bg-white/90 dark:bg-[#141418]/90 backdrop-blur-md border border-gray-200/80 dark:border-white/10 shadow-[0_6px_25px_rgba(0,0,0,0.06)] hover:border-gray-300"
            }
          `}
        >
          {/* ── LEFT SECTION: Logo & Brand Name ────────────────────── */}
          <div
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="relative w-12 h-9 sm:w-14 sm:h-10 overflow-hidden transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
              <img
                src="/new logo.png"
                alt="Sabu Granite Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel text-xs sm:text-sm font-bold tracking-wider text-gray-900 dark:text-white group-hover:text-[#C8A96A] transition-colors leading-none">
                SABU GRANITE
              </span>
              <span className="text-[7.5px] uppercase tracking-[0.2em] text-[#C8A96A] font-bold mt-0.5 font-sans">
                Sabu Granite Industries
              </span>
            </div>
          </div>

          {/* ── CENTER SECTION: Clean Compact Nav Items ── */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => {
              const isActive = link.hash ? false : location.pathname === link.path;
              const isDropdownOpen = activeDropdown === link.label;

              if (link.label === "Collections") {
                return (
                  <div
                    key={link.label}
                    className="relative py-1"
                    onMouseEnter={() => setActiveDropdown("Collections")}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      onClick={() => handleNavClick('/products')}
                      className={`flex items-center gap-1 text-[11px] tracking-[0.12em] uppercase font-sans-luxury font-semibold transition-all duration-200 relative group ${
                        location.pathname.startsWith('/products') ? "text-[#C8A96A]" : "text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      <span>Collections</span>
                      <ChevronDown className="w-3 h-3 text-[#C8A96A] group-hover:rotate-180 transition-transform duration-200" />
                      <span className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#C8A96A] transition-all duration-200 ${location.pathname.startsWith('/products') ? "w-full" : "w-0 group-hover:w-full"}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full -left-6 w-56 bg-white dark:bg-[#16161a] border border-gray-200 dark:border-white/10 rounded-xl p-2.5 text-gray-900 dark:text-white space-y-1 z-50 shadow-xl backdrop-blur-xl"
                        >
                          <div className="px-2.5 py-1 text-[9px] uppercase tracking-widest text-[#C8A96A] font-bold border-b border-gray-100 dark:border-white/5 mb-1">
                            Stone Categories
                          </div>
                          {STONE_CATEGORIES.map((cat) => (
                            <div
                              key={cat.id}
                              onClick={() => handleNavClick(`/products?category=${encodeURIComponent(cat.name)}`)}
                              className="px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 cursor-pointer transition-all flex items-center justify-between text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-[#C8A96A]"
                            >
                              <span>{cat.name}</span>
                              <ArrowUpRight className="w-3 h-3 text-gray-400 opacity-60" />
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              if (link.label === "Gallery") {
                return (
                  <div
                    key={link.label}
                    className="relative py-1"
                    onMouseEnter={() => setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      onClick={() => handleNavClick(link.path)}
                      className={`flex items-center gap-1 text-[11px] tracking-[0.12em] uppercase font-sans-luxury font-semibold transition-all duration-200 relative group ${
                        location.pathname.includes('/gallery') ? "text-[#C8A96A]" : "text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3 h-3 text-[#C8A96A] group-hover:rotate-180 transition-transform duration-200" />
                      <span className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#C8A96A] transition-all duration-200 ${location.pathname.includes('/gallery') ? "w-full" : "w-0 group-hover:w-full"}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full -left-6 w-56 bg-white dark:bg-[#16161a] border border-gray-200 dark:border-white/10 rounded-xl p-2.5 text-gray-900 dark:text-white space-y-1 z-50 shadow-xl backdrop-blur-xl"
                        >
                          <div className="px-2.5 py-1 text-[9px] uppercase tracking-widest text-[#C8A96A] font-bold border-b border-gray-100 dark:border-white/5 mb-1">
                            {link.label}
                          </div>
                          {[
                            { name: "All Slabs", param: "All" },
                            { name: "Mines & Mining", param: "Mines" },
                            { name: "Factory Operations", param: "Factory" },
                            { name: "Machines & Saws", param: "Machines" },
                            { name: "Finished Projects", param: "Projects" },
                          ].map((cat) => (
                            <div
                              key={cat.param}
                              onClick={() => handleNavClick(`/gallery?category=${cat.param}`)}
                              className="px-2.5 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 cursor-pointer transition-all flex items-center justify-between text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-[#C8A96A]"
                            >
                              <span>{cat.name}</span>
                              <ArrowUpRight className="w-3 h-3 text-gray-400 opacity-60" />
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.path, link.hash)}
                  className="relative group text-[11px] tracking-[0.12em] uppercase font-sans-luxury font-semibold transition-all duration-200 py-1"
                >
                  <span className={isActive ? "text-[#C8A96A]" : "text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white"}>
                    {link.label}
                  </span>
                  <span className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#C8A96A] transition-all duration-200 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                </button>
              );
            })}
          </div>

          {/* ── RIGHT SECTION: Action Icons & Gold CTA Pill ── */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#C8A96A] transition-all rounded-full bg-gray-100/80 dark:bg-white/5 border border-gray-200/80 dark:border-white/10"
              title="Search"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => navigate('/booking-box')}
              className="relative p-2 text-gray-700 dark:text-gray-300 hover:text-[#C8A96A] transition-all rounded-full bg-gray-100/80 dark:bg-white/5 border border-gray-200/80 dark:border-white/10"
              title="Booking Box"
            >
              <Heart className="w-3.5 h-3.5" />
              {sampleCart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#C8A96A] text-black text-[8px] font-bold flex items-center justify-center">
                  {sampleCart.length}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate('/admin')}
              className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#C8A96A] transition-all rounded-full bg-gray-100/80 dark:bg-white/5 border border-gray-200/80 dark:border-white/10"
              title="Admin Panel"
            >
              <User className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#C8A96A] transition-all rounded-full bg-gray-100/80 dark:bg-white/5 border border-gray-200/80 dark:border-white/10"
              title="Theme Toggle"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => setIsConsultationModalOpen(true)}
              className="px-4 py-1.5 rounded-full bg-[#C8A96A] hover:bg-[#D8B98A] text-black font-sans-luxury text-[10px] tracking-wider uppercase font-bold shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5"
            >
              <span>Book Visit</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsConsultationModalOpen(true)}
              className="px-3 py-1 bg-[#C8A96A] text-black font-sans-luxury text-[9px] tracking-wider uppercase rounded-full font-bold shadow-sm"
            >
              Book
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 dark:text-white p-1"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 bottom-0 z-50 w-[82vw] max-w-[340px] bg-white dark:bg-[#121215] border-r border-gray-200 dark:border-white/10 rounded-r-2xl shadow-xl md:hidden flex flex-col pt-5 pb-5 overflow-y-auto"
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-white/10">
                <span className="font-cinzel text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                  SABU GRANITE
                </span>
                <button onClick={() => setIsOpen(false)}>
                  <X className="w-4 h-4 text-gray-700 dark:text-white" />
                </button>
              </div>
              <div className="flex-grow py-4 flex flex-col gap-1 px-4">
                {mobileMenuItems.map((item) => {
                  const hasSubmenu = item.submenu && item.submenu.length > 0;
                  const isExpanded = expandedItems[item.label];

                  return (
                    <div key={item.label} className="w-full">
                      {hasSubmenu ? (
                        <div>
                          <div className="flex items-center justify-between w-full py-2.5 px-3 rounded-lg text-xs font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5">
                            <button
                              onClick={() => handleNavClick(item.path, item.hash)}
                              className="flex items-center gap-2.5 flex-1 text-left"
                            >
                              {item.icon}
                              <span>{item.label}</span>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(item.label);
                              }}
                              className="p-1.5 hover:text-[#C8A96A] transition-colors rounded-full"
                              aria-label={`Toggle ${item.label} dropdown`}
                            >
                              <ChevronDown className={`w-3.5 h-3.5 text-[#C8A96A] transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                            </button>
                          </div>
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="pl-9 pr-3 py-1 space-y-1 overflow-hidden"
                              >
                                {item.submenu.map((sub) => (
                                  <button
                                    key={sub.label}
                                    onClick={() => handleNavClick(sub.path)}
                                    className="w-full text-left py-1.5 px-2.5 rounded-md text-[11px] font-medium text-gray-600 dark:text-gray-400 hover:text-[#C8A96A] dark:hover:text-[#C8A96A] hover:bg-gray-50 dark:hover:bg-white/5 flex items-center justify-between transition-colors"
                                  >
                                    <span>{sub.label}</span>
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleNavClick(item.path, item.hash)}
                          className="w-full text-left py-2.5 px-3 rounded-lg text-xs font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5 flex items-center gap-2.5"
                        >
                          {item.icon}
                          <span>{item.label}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;