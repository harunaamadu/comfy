// src/app/(auth)/layout.tsx
import { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { ShoppingBag, Shield, Truck, HeadphonesIcon } from "lucide-react";
import "../globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Comfy",
    default: "Authentication | Comfy",
  },
  description:
    "Secure authentication for Comfy - Your trusted multi-vendor e-commerce platform",
};

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const siteName = process.env.WEBSITE_NAME;

  return (
    <div
      className={`min-h-screen w-full bg-linear-to-br from-primary/10 via-background to-secondary/5 ${inter.className}`}
    >
      <div className="container min-h-screen flex flex-col items-center justify-center lg:grid lg:grid-cols-2 lg:p-0">
        {/* Left Column - Brand Showcase (Hidden on mobile) */}
        <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
          <div className="absolute inset-0 bg-linear-to-br from-primary to-primary/80" />

          {/* Brand Logo */}
          <div className="relative z-20 flex items-center text-lg font-medium">
            <Link href="/" className="flex items-center space-x-2 text-white">
              <span className="font-bold text-xl capitalize">{siteName}</span>
            </Link>
          </div>

          {/* Hero Content */}
          <div className="relative z-20 mt-auto">
            <blockquote className="space-y-4">
              <p className="text-lg">
                "<span className="capitalize">{siteName}</span> has transformed how I shop online. With thousands of
                trusted vendors and secure payments, I always find what I need."
              </p>
              <footer className="text-sm">
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-white/70">
                  Verified Buyer • 500+ purchases
                </div>
              </footer>
            </blockquote>
          </div>

          {/* Feature Grid */}
          <div className="relative z-20 mt-16 grid grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-white/80 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Secure Shopping</h4>
                <p className="text-xs text-white/70">256-bit SSL encrypted</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Truck className="h-5 w-5 text-white/80 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Free Shipping</h4>
                <p className="text-xs text-white/70">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <HeadphonesIcon className="h-5 w-5 text-white/80 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">24/7 Support</h4>
                <p className="text-xs text-white/70">Always here to help</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <ShoppingBag className="h-5 w-5 text-white/80 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">1000+ Vendors</h4>
                <p className="text-xs text-white/70 capitalize">Global {siteName}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Auth Forms */}
        <div className="lg:p-4">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-87.5 md:w-100">
            {/* Mobile Logo (Visible only on mobile) */}
            <div className="flex flex-col space-y-2 text-center lg:hidden">
              <Link
                href="/"
                className="flex items-center justify-center space-x-2 text-primary mb-4"
              >
                <span className="font-bold text-2xl capitalize">{siteName}</span>
              </Link>
            </div>

            {/* Auth Content */}
            {children}

            {/* Terms and Privacy */}
            <p className="px-8 text-center text-sm text-muted-foreground">
              By continuing, you agree to our{" "}
              <Link
                href="/terms"
                className="underline underline-offset-4 hover:text-primary"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
