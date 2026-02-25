comfy/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (store)/
│   │   │   ├── products/
│   │   │   │   ├── [slug]/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── categories/
│   │   │   │   └── [category]/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── cart/
│   │   │   │   └── page.tsx
│   │   │   ├── wishlist/
│   │   │   │   └── page.tsx
│   │   │   ├── profile/
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── (admin)/                 # ⭐ Admin dashboard
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── products/
│   │   │   ├── orders/
│   │   │   ├── customers/
│   │   │   ├── analytics/
│   │   │   └── layout.tsx
│   │   │
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   └── [...nextauth]/
│   │   │   │       └── route.ts
│   │   │   ├── products/
│   │   │   │   ├── route.ts
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts
│   │   │   ├── categories/
│   │   │   │   └── route.ts
│   │   │   ├── payments/            # ⭐ Payments API
│   │   │   ├── users/
│   │   │   └── webhook/
│   │   │       └── sanity/
│   │   │           └── route.ts
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   └── providers.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   └── ...
│   │   │
│   ├── features/            # ⭐ Feature-driven architecture
│   │   ├── auth/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   ├── checkout/
│   │   ├── orders/
│   │   └── users/
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   │
│   │   ├── products/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   ├── ProductFilters.tsx
│   │   │   └── ProductDetails.tsx
│   │   │
│   │   ├── cart/
│   │   │   ├── CartItem.tsx
│   │   │   ├── CartSummary.tsx
│   │   │   └── CartDrawer.tsx
│   │   │
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   └── AuthGuard.tsx
│   │   │
│   │   └── shared/
│   │       ├── Loader.tsx
│   │       ├── ErrorBoundary.tsx
│   │       └── SearchBar.tsx
│   │
│   ├── lib/
│   │   ├── auth/
│   │   │   ├── auth.config.ts
│   │   │   └── auth.options.ts
│   │   │
│   │   ├── sanity/
│   │   │   ├── client.ts
│   │   │   ├── queries.ts
│   │   │   └── schemas/
│   │   │       ├── product.ts
│   │   │       ├── category.ts
│   │   │       └── user.ts
│   │   │
│   │   ├── store/
│   │   │   ├── cartStore.ts
│   │   │   ├── wishlistStore.ts
│   │   │   └── uiStore.ts
│   │   │
│   │   ├── validations/
│   │   │   ├── auth.ts
│   │   │   └── product.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── cn.ts
│   │   │   ├── formatPrice.ts
│   │   │   └── constants.ts
│   │   │
│   │   └── db/
│   │       └── (future migrations if using Prisma/Drizzle)
│   │
│   ├── hooks/
│   │   ├── useCart.ts
│   │   ├── useWishlist.ts
│   │   ├── useDebounce.ts
│   │   └── useLocalStorage.ts
│   │
│   └── types/
│       ├── product.ts
│       ├── user.ts
│       ├── cart.ts
│       └── api.ts
│
├── public/
│   ├── images/
│   └── fonts/
│
├── middleware.ts
├── sanity.config.ts
├── sanity.cli.ts
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json

{/* Top Bar */}
      <div className="bg-primary text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Truck className="h-4 w-4" />
              Free shipping over $50
            </span>
            <span className="flex items-center gap-1">
              <HeadphonesIcon className="h-4 w-4" />
              24/7 Support
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/track-order" className="hover:underline">Track Order</Link>
            <Link href="/help" className="hover:underline">Help</Link>
          </div>
        </div>
      </div>