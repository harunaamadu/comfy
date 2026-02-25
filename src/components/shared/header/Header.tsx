"use client";

import { useEffect, useRef, useState } from "react";
import AuthButton from "@/components/auth/AuthButton";
import Logo from "../logo/Logo";
import CartButton from "@/components/cart/CartButton";
import FavouriteButton from "@/components/wishlist/FavouriteButton";
import SearchButton from "@/components/search/SearchButton";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import Navbar from "./Navbar";
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { Button } from "@/components/ui/button";

const Header = () => {
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollRef = useRef(0);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!headerRef.current) return;

    // Page load animation
    gsap.from(headerRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    });

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const lastScroll = lastScrollRef.current;

      if (!headerRef.current) return;

      // Always show header at very top
      if (currentScroll <= 10) {
        gsap.to(headerRef.current, { y: 0, duration: 0.25 });
      }
      // Scroll down → hide
      else if (currentScroll > lastScroll) {
        gsap.to(headerRef.current, {
          y: -headerRef.current.offsetHeight,
          duration: 0.25,
          ease: "power2.out",
        });
      }
      // Scroll up → show (ANY POINT)
      else {
        gsap.to(headerRef.current, {
          y: 0,
          duration: 0.25,
          ease: "power2.out",
        });
      }

      // Shadow logic
      setScrolled(currentScroll > 100);

      // Update last scroll
      lastScrollRef.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "w-full h-fit fixed top-0 left-0 z-50 bg-background transition-shadow duration-300",
        scrolled ? "shadow-md" : "shadow-none",
      )}
    >
      <div className="container flex items-center justify-between gap-6 h-fit py-0">
        <div className="flex items-center gap-4 md:gap-6">
          <Button
            variant="ghost"
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden mr-4"
          >
            <Menu className="h-5 w-5" />
          </Button>

          <Logo />
        </div>

        <Navbar />

        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        <div className="flex items-center gap-4 md:gap-6">
          <SearchButton />
          <FavouriteButton />
          <CartButton />
          <AuthButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
