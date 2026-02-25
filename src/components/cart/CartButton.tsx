"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap } from "gsap";
import { Badge } from "../ui/badge";

const CartButton = () => {
  const items = useCartStore((s) => s.items);
  const count = items.reduce((acc, item) => acc + item.quantity, 0);

  // ref for the badge
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (count > 0 && badgeRef.current) {
      // GSAP bounce scale animation
      gsap.fromTo(
        badgeRef.current,
        { scale: 0 },
        {
          scale: 1.3,
          duration: 0.2,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
        }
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
      <Link href="/cart">
        <ShoppingCart className="h-5 w-5" />

        {count > 0 && (
          <Badge
            ref={badgeRef}
            className={cn(
              "absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 font-semibold text-primary-foreground"
            )}
          >
            {count}
          </Badge>
        )}
      </Link>
    </Button>
  );
};

export default CartButton;