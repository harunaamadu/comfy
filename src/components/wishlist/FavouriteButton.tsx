"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "@/lib/store/wishlistStore";

const FavouriteButton = () => {
  // Fetch favourite items from store
  const items = useWishlistStore((s) => s.items);
  const count = items.length;

  // Ref for badge animation
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (count > 0 && badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { scale: 0 },
        { scale: 1.3, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1 }
      );
    }
  }, [count]);

  return (
    <Button
      asChild
      variant="ghost"
      size="icon-lg"
      className="relative overflow-visible"
    >
      <Link href="/wishlist">
        <Heart className="h-5 w-5" />

        {count > 0 && (
          <span
            ref={badgeRef}
            className={cn(
              "absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white"
            )}
          >
            {count}
          </span>
        )}
      </Link>
    </Button>
  );
};

export default FavouriteButton;