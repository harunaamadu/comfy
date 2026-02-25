"use client";

import { useState, Fragment } from "react";
import {
  ShoppingBag,
  X,
  ChevronDown,
  ChevronRight,
  Home,
  Sparkles,
  Heart,
  User,
  Settings,
  LogOut,
  HelpCircle,
  Shield,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cartStore";
import { useWishlistStore } from "@/lib/store/wishlistStore";

// Import these from a separate config file
import { navlinks, megaMenuData, type NavLink } from "@/lib/constants/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SubMenuItem {
  title: string;
  href?: string;
  items?: SubMenuItem[];
  icon?: React.ReactNode;
  badge?: string;
  isNew?: boolean;
  isHot?: boolean;
}

// Improved SubMenu component with better TypeScript support
const SubMenu = ({
  title,
  items,
  onItemClick,
  level = 0,
}: {
  title: string;
  items: SubMenuItem[];
  onItemClick: () => void;
  level?: number;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between capitalize py-3 px-2 text-gray-700 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-lg"
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        aria-expanded={isOpen}
        aria-label={`${title} menu ${isOpen ? 'expanded' : 'collapsed'}`}
      >
        <span className="font-medium">{title}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden bg-gray-50/50"
          >
            <div className="py-2">
              {items.map((item, index) => (
                <Fragment key={`${title}-${item.title}-${index}`}>
                  {item.items ? (
                    <SubMenu
                      title={item.title}
                      items={item.items}
                      onItemClick={onItemClick}
                      level={level + 1}
                    />
                  ) : (
                    <Link
                      href={item.href || "#"}
                      className="flex items-center gap-3 py-2 px-2 text-sm text-gray-600 hover:text-primary hover:bg-white/50 transition-colors rounded-lg"
                      style={{ paddingLeft: `${(level + 1) * 16 + 16}px` }}
                      onClick={onItemClick}
                    >
                      {item.icon && (
                        <span className="text-lg">{item.icon}</span>
                      )}
                      <span>{item.title}</span>
                      <div className="ml-auto flex items-center gap-1">
                        {item.badge && (
                          <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                            {item.badge}
                          </span>
                        )}
                        {item.isNew && (
                          <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full">
                            NEW
                          </span>
                        )}
                        {item.isHot && (
                          <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full flex items-center gap-1">
                            <Sparkles className="h-3 w-3" />
                            HOT
                          </span>
                        )}
                      </div>
                    </Link>
                  )}
                </Fragment>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Improved Account menu items with proper types
const accountItems = [
  { icon: <User className="h-4 w-4" />, label: "Profile", href: "/profile" },
  { icon: <Heart className="h-4 w-4" />, label: "Wishlist", href: "/wishlist" },
  { icon: <ShoppingBag className="h-4 w-4" />, label: "Orders", href: "/orders" },
  { icon: <Settings className="h-4 w-4" />, label: "Settings", href: "/settings" },
] as const;

// Support items
const supportItems = [
  { icon: <HelpCircle className="h-4 w-4" />, label: "Help Center", href: "/help" },
  { icon: <Shield className="h-4 w-4" />, label: "Privacy Policy", href: "/privacy" },
  { icon: <Truck className="h-4 w-4" />, label: "Shipping Info", href: "/shipping" },
] as const;

// Deal items for dropdown
const dealItems: SubMenuItem[] = [
  { title: "Today's Deals", href: "/deals/today", icon: "🔥", badge: "-50%" },
  { title: "Clearance", href: "/deals/clearance", icon: "💰" },
  { title: "Flash Sales", href: "/deals/flash", icon: "⚡", isHot: true },
  { title: "Coupons", href: "/deals/coupons", icon: "🎫" },
];

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [activeTab, setActiveTab] = useState<"menu" | "account" | "support">("menu");
  const { data: session, status } = useSession();
  const { items: cartItems } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();

  const user = session?.user;
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  // Transform mega menu data for mobile
  const getMegaMenuItems = (): SubMenuItem[] => {
    if (!megaMenuData) return [];

    return Object.entries(megaMenuData).map(([key, data]) => ({
      title: key.charAt(0).toUpperCase() + key.slice(1),
      items: data.columns?.map((column) => ({
        title: column.title,
        items: column.items?.map((item) => ({
          title: item.label,
          href: item.href,
          icon: item.icon,
          badge: item.badge,
          isNew: item.isNew,
          isHot: item.isHot,
        })) || [],
      })) || [],
    }));
  };

  const megaMenuItems = getMegaMenuItems();

  // Handle sign out with error handling
  const handleSignOut = async () => {
    try {
      await signOut({ callbackUrl: "/" });
      onClose();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 h-screen bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 w-full min-h-screen max-w-sm bg-background shadow-2xl z-50 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            {/* Header */}
            <div className="sticky top-0 bg-background border-b z-10">
              <div className="flex items-center justify-between p-4">
                <Link href="/" onClick={onClose} className="flex items-center gap-2">
                  <span className="text-xl font-bold text-primary">Comfy</span>
                </Link>

                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Tab Navigation */}
              <div className="flex border-t">
                {[
                  { id: "menu", label: "Menu", icon: <Home className="h-4 w-4" /> },
                  { id: "account", label: "Account", icon: <User className="h-4 w-4" /> },
                  { id: "support", label: "Support", icon: <HelpCircle className="h-4 w-4" /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                      activeTab === tab.id
                        ? "text-primary border-b-2 border-primary"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                    aria-current={activeTab === tab.id ? "page" : undefined}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-2 px-4">
              <AnimatePresence mode="wait">
                {/* Menu Tab */}
                {activeTab === "menu" && (
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2"
                  >
                    {/* Regular navigation links */}
                    {navlinks?.map((link: NavLink, index) => {
                      // Check if link has mega menu
                      if (link.hasMegaMenu) {
                        const megaItem = megaMenuItems.find(
                          (m) => m.title.toLowerCase() === link.label?.toLowerCase()
                        );
                        
                        if (megaItem) {
                          return (
                            <SubMenu
                              key={`${link.label}-${index}`}
                              title={link.label}
                              items={megaItem.items || []}
                              onItemClick={onClose}
                            />
                          );
                        }
                      }

                      // Check if link has dropdown (like Deals)
                      if (link.hasDropdown) {
                        return (
                          <SubMenu
                            key={`${link.label}-${index}`}
                            title={link.label}
                            items={dealItems}
                            onItemClick={onClose}
                          />
                        );
                      }

                      // Regular link
                      return (
                        <Link
                          key={`${link.label}-${index}`}
                          href={link.href || "#"}
                          className="flex items-center justify-between py-3 px-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
                          onClick={onClose}
                        >
                          <span className="font-medium">{link.label}</span>
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </Link>
                      );
                    })}
                  </motion.div>
                )}

                {/* Account Tab */}
                {activeTab === "account" && (
                  <motion.div
                    key="account"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1"
                  >
                    {/* User Info Card */}
                    <div className="bg-linear-to-r from-primary/10 to-secondary/10 rounded-lg p-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg overflow-hidden">
                          {user?.image ? (
                            <Image
                              src={user.image}
                              alt={user.name ?? "User avatar"}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                              priority={false}
                            />
                          ) : (
                            <User className="h-6 w-6" />
                          )}
                        </div>
                        <div className="flex-1">
                          {user ? (
                            <>
                              <p className="font-semibold">{user.name}</p>
                              <p className="text-sm text-gray-500 truncate">{user.email}</p>
                              {user.role && (
                                <p className="text-xs text-primary mt-1 capitalize">{user.role}</p>
                              )}
                            </>
                          ) : (
                            <div>
                              <p className="text-sm text-gray-600">
                                Browsing in <span className="text-primary font-semibold">Guest</span> mode
                              </p>
                              <Link
                                href="/login"
                                className="text-sm text-primary hover:underline inline-flex items-center gap-1 mt-1"
                                onClick={onClose}
                              >
                                Sign in <ChevronRight className="h-3 w-3" />
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Account Items */}
                    {accountItems.map((item, index) => (
                      <Link
                        key={`${item.label}-${index}`}
                        href={item.href}
                        className="flex items-center justify-between py-3 px-2 rounded-lg transition-colors hover:text-primary hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        onClick={onClose}
                      >
                        <div className="flex items-center gap-3">
                          {item.icon}
                          <span className="font-medium">{item.label}</span>
                        </div>
                        {item.label === "Wishlist" && wishlistCount > 0 && (
                          <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                            {wishlistCount}
                          </span>
                        )}
                        {item.label === "Orders" && cartCount > 0 && (
                          <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                            {cartCount}
                          </span>
                        )}
                      </Link>
                    ))}

                    {/* Logout Button - Only show when authenticated */}
                    {user && (
                      <Button
                        variant="ghost"
                        onClick={handleSignOut}
                        className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 mt-4 gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    )}
                  </motion.div>
                )}

                {/* Support Tab */}
                {activeTab === "support" && (
                  <motion.div
                    key="support"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-1"
                  >
                    {supportItems.map((item, index) => (
                      <Link
                        key={`${item.label}-${index}`}
                        href={item.href}
                        className="flex items-center gap-3 py-3 px-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
                        onClick={onClose}
                      >
                        {item.icon}
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    ))}

                    {/* Live Chat Button */}
                    <button 
                      className="w-full mt-4 bg-primary text-white py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      onClick={() => {
                        // Add your live chat logic here
                        console.log("Open live chat");
                        onClose();
                      }}
                    >
                      <span>Live Chat</span>
                    </button>

                    {/* Contact Info */}
                    <div className="mt-6 pt-4 border-t">
                      <p className="text-sm text-gray-500 text-center">
                        Need immediate help?
                        <br />
                        Call us at{" "}
                        <a 
                          href="tel:1-800-123-4567" 
                          className="font-semibold text-primary hover:underline"
                        >
                          233-24-858-4525
                        </a>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-background border-t p-4 text-xs text-gray-500">
              <div className="flex justify-center gap-4">
                <Link href="/terms" onClick={onClose} className="hover:text-primary transition-colors">
                  Terms
                </Link>
                <Link href="/privacy" onClick={onClose} className="hover:text-primary transition-colors">
                  Privacy
                </Link>
                <Link href="/cookies" onClick={onClose} className="hover:text-primary transition-colors">
                  Cookies
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;