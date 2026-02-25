// src/components/layout/navbar.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Sparkles,
  Clock,
  Truck,
  Shield,
  Gift,
  ArrowRight,
  Menu,
} from "lucide-react";
import Image from "next/image";
import MobileMenu from "./MobileMenu";

// Types
interface MegaMenuItem {
  label: string;
  href: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: string;
  isNew?: boolean;
  isHot?: boolean;
}

interface MegaMenuColumn {
  title: string;
  items: MegaMenuItem[];
}

interface MegaMenuAdvert {
  title: string;
  description: string;
  image: string;
  cta: string;
  ctaHref: string;
  bgColor?: string;
}

interface MegaMenuData {
  columns: MegaMenuColumn[];
  advert?: MegaMenuAdvert;
}

interface NavProps {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
  hasDropdown?: boolean;
  isDisabled?: boolean;
  megaMenuData?: MegaMenuData;
}

// Mega menu data for different categories
export const megaMenuData: Record<string, MegaMenuData> = {
  shop: {
    columns: [
      {
        title: "Popular Categories",
        items: [
          {
            label: "Electronics",
            href: "/shop/electronics",
            description: "Latest gadgets & tech",
            icon: "💻",
            isHot: true,
          },
          {
            label: "Fashion",
            href: "/shop/fashion",
            description: "Trendy clothing & accessories",
            icon: "👕",
            isNew: true,
          },
          {
            label: "Home & Living",
            href: "/shop/home-living",
            description: "Furniture & decor",
            icon: "🏠",
          },
          {
            label: "Sports & Outdoors",
            href: "/shop/sports",
            description: "Gear & equipment",
            icon: "⚽",
          },
          {
            label: "Beauty & Health",
            href: "/shop/beauty",
            description: "Skincare & wellness",
            icon: "💄",
          },
          {
            label: "Toys & Games",
            href: "/shop/toys",
            description: "Fun for all ages",
            icon: "🎮",
          },
        ],
      },
      {
        title: "Trending Now",
        items: [
          {
            label: "New Arrivals",
            href: "/shop/new",
            description: "Fresh from vendors",
            icon: "✨",
            badge: "25+",
          },
          {
            label: "Best Sellers",
            href: "/shop/best-sellers",
            description: "Most popular items",
            icon: "🏆",
            isHot: true,
          },
          {
            label: "Deals of the Day",
            href: "/shop/deals",
            description: "Limited time offers",
            icon: "🔥",
            badge: "-50%",
          },
          {
            label: "Coming Soon",
            href: "/shop/coming-soon",
            description: "Pre-order now",
            icon: "⏳",
          },
          {
            label: "Gift Cards",
            href: "/shop/gift-cards",
            description: "Perfect presents",
            icon: "🎁",
          },
        ],
      },
      {
        title: "Shop by Price",
        items: [
          {
            label: "Under $25",
            href: "/shop/under-25",
            description: "Budget-friendly finds",
          },
          {
            label: "$25 - $50",
            href: "/shop/25-50",
            description: "Great value",
          },
          {
            label: "$50 - $100",
            href: "/shop/50-100",
            description: "Mid-range picks",
          },
          {
            label: "$100 - $250",
            href: "/shop/100-250",
            description: "Premium quality",
          },
          {
            label: "$250+",
            href: "/shop/250-plus",
            description: "Luxury items",
          },
        ],
      },
    ],
    advert: {
      title: "Summer Sale!",
      description: "Up to 50% off on selected items. Limited time offer!",
      image: "/images/summer-sale.jpg",
      cta: "Shop Now",
      ctaHref: "/shop/sale",
      bgColor: "from-orange-500 to-pink-500",
    },
  },
  electronics: {
    columns: [
      {
        title: "Computers",
        items: [
          {
            label: "Laptops",
            href: "/shop/electronics/laptops",
            icon: "💻",
            isHot: true,
          },
          { label: "Desktops", href: "/shop/electronics/desktops", icon: "🖥️" },
          { label: "Tablets", href: "/shop/electronics/tablets", icon: "📱" },
          { label: "Monitors", href: "/shop/electronics/monitors", icon: "🖥️" },
          {
            label: "Accessories",
            href: "/shop/electronics/accessories",
            icon: "⌨️",
          },
        ],
      },
      {
        title: "Smartphones",
        items: [
          {
            label: "iPhone",
            href: "/shop/electronics/iphone",
            icon: "📱",
            isNew: true,
          },
          { label: "Samsung", href: "/shop/electronics/samsung", icon: "📱" },
          {
            label: "Google Pixel",
            href: "/shop/electronics/pixel",
            icon: "📱",
          },
          { label: "OnePlus", href: "/shop/electronics/oneplus", icon: "📱" },
          {
            label: "Accessories",
            href: "/shop/electronics/phone-accessories",
            icon: "🔌",
          },
        ],
      },
      {
        title: "Audio",
        items: [
          {
            label: "Headphones",
            href: "/shop/electronics/headphones",
            icon: "🎧",
            isHot: true,
          },
          { label: "Earbuds", href: "/shop/electronics/earbuds", icon: "🎧" },
          { label: "Speakers", href: "/shop/electronics/speakers", icon: "🔊" },
          {
            label: "Soundbars",
            href: "/shop/electronics/soundbars",
            icon: "🔊",
          },
        ],
      },
    ],
    advert: {
      title: "New iPhone 15",
      description: "Pre-order now with exclusive bundle offers!",
      image: "/images/iphone-15.jpg",
      cta: "Pre-order",
      ctaHref: "/shop/electronics/iphone-15",
      bgColor: "from-blue-500 to-purple-500",
    },
  },
};

export const navlinks: NavProps[] = [
  {
    label: "home",
    href: "/",
  },
  {
    label: "shop",
    href: "/shop",
    hasMegaMenu: true,
    megaMenuData: megaMenuData.shop,
  },
  {
    label: "electronics",
    href: "/electronics",
    hasMegaMenu: true,
    megaMenuData: megaMenuData.electronics,
  },
  {
    label: "deals",
    href: "/deals",
    hasDropdown: true,
  },
  {
    label: "vendors",
    href: "/vendors",
  },
  {
    label: "about",
    href: "/about",
  },
  {
    label: "contact",
    href: "/contact",
  },
];

// Dropdown component for simple dropdown menus
const SimpleDropdown = ({
  label,
  items,
}: {
  label: string;
  items: NavProps[];
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
      >
        {label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-48 bg-background rounded-lg shadow-lg border py-2 z-50"
          >
            {items.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Mega Menu component
const MegaMenu = ({
  data,
  isOpen,
  onClose,
}: {
  data: MegaMenuData;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40 h-screen"
            onClick={onClose}
          />
          <motion.div
            ref={megaMenuRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="absolute top-full left-0 -translate-x-110 min-w-[calc(100svw-400px)] bg-white shadow-xl border-t z-50"
          >
            <div className="container mx-auto px-4 py-8">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Menu Columns */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8">
                  {data.columns.map((column, colIndex) => (
                    <div key={colIndex}>
                      <h3 className="font-bold text-gray-900 mb-4 text-lg">
                        {column.title}
                      </h3>
                      <ul className="space-y-3">
                        {column.items.map((item, itemIndex) => (
                          <motion.li
                            key={itemIndex}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: itemIndex * 0.05 }}
                          >
                            <Link
                              href={item.href}
                              className="group flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-all"
                              onClick={onClose}
                            >
                              {item.icon && (
                                <span className="text-xl">{item.icon}</span>
                              )}
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-gray-700 group-hover:text-primary transition-colors">
                                    {item.label}
                                  </span>
                                  {item.isNew && (
                                    <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-xs font-medium rounded">
                                      NEW
                                    </span>
                                  )}
                                  {item.isHot && (
                                    <span className="px-1.5 py-0.5 bg-orange-100 text-orange-600 text-xs font-medium rounded flex items-center gap-1">
                                      <Sparkles className="h-3 w-3" />
                                      HOT
                                    </span>
                                  )}
                                  {item.badge && (
                                    <span className="px-1.5 py-0.5 bg-green-100 text-green-600 text-xs font-medium rounded">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                {item.description && (
                                  <p className="text-xs text-gray-500 mt-1">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Advertisement */}
                {data.advert && (
                  <div className="lg:col-span-1">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className={`bg-linear-to-br ${data.advert.bgColor} rounded-xl p-6 text-white h-full flex flex-col`}
                    >
                      <h4 className="text-xl font-bold mb-2">
                        {data.advert.title}
                      </h4>
                      <p className="text-sm text-white/90 mb-4">
                        {data.advert.description}
                      </p>
                      <Link
                        href={data.advert.ctaHref}
                        className="mt-auto inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                        onClick={onClose}
                      >
                        {data.advert.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </motion.div>
                  </div>
                )}
              </div>

              {/* Quick Links Footer */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    {
                      icon: Truck,
                      label: "Free Shipping",
                      desc: "On orders over $50",
                    },
                    {
                      icon: Shield,
                      label: "Secure Payment",
                      desc: "100% protected",
                    },
                    {
                      icon: Clock,
                      label: "24/7 Support",
                      desc: "We're here to help",
                    },
                    {
                      icon: Gift,
                      label: "Gift Cards",
                      desc: "Give the gift of choice",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <item.icon className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {item.label}
                        </p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Main Navbar Component
const Navbar = () => {
  const pathname = usePathname();
  const [openMegaMenu, setOpenMegaMenu] = useState<string | null>(null);

  const handleMegaMenuOpen = (label: string) => {
    setOpenMegaMenu(openMegaMenu === label ? null : label);
  };

  const handleMegaMenuClose = () => {
    setOpenMegaMenu(null);
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="z-50 transition-all duration-300">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navlinks.map((link, index) => {
                const isActive = pathname === link.href;
                const isMegaMenuOpen = openMegaMenu === link.label;

                if (link.hasMegaMenu && link.megaMenuData) {
                  return (
                    <div key={index} className="relative">
                      <button
                        onClick={() => handleMegaMenuOpen(link.label)}
                        className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg capitalize transition-all ${
                          isActive || isMegaMenuOpen
                            ? "text-primary bg-primary/5"
                            : "text-gray-700 hover:text-primary hover:bg-gray-50"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isMegaMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <MegaMenu
                        data={link.megaMenuData}
                        isOpen={isMegaMenuOpen}
                        onClose={handleMegaMenuClose}
                      />
                    </div>
                  );
                }

                if (link.hasDropdown) {
                  const dropdownItems: NavProps[] = [
                    { label: "Today's Deals", href: "/deals/today" },
                    { label: "Clearance", href: "/deals/clearance" },
                    { label: "Flash Sales", href: "/deals/flash" },
                    { label: "Coupons", href: "/deals/coupons" },
                  ];
                  return (
                    <SimpleDropdown
                      key={index}
                      label={link.label}
                      items={dropdownItems}
                    />
                  );
                }

                return (
                  <Link
                    key={index}
                    href={link.href}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                      isActive
                        ? "text-primary bg-primary/5"
                        : "text-gray-700 hover:text-primary hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-full ml-8"
              >
                <Menu className="h-5 w-5 text-gray-600" />
              </button> */}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
