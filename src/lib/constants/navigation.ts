export interface NavLink {
  label: string;
  href?: string;
  hasMegaMenu?: boolean;
  hasDropdown?: boolean;
}

export const navlinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", hasMegaMenu: true },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Deals", hasDropdown: true },
  { label: "Categories", hasMegaMenu: true },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export interface MegaMenuItem {
  label: string;
  href: string;
  icon?: string;
  badge?: string;
  isNew?: boolean;
  isHot?: boolean;
}

export interface MegaMenuColumn {
  title: string;
  items: MegaMenuItem[];
}

export interface MegaMenuCategory {
  columns: MegaMenuColumn[];
}

export const megaMenuData: Record<string, MegaMenuCategory> = {
  shop: {
    columns: [
      {
        title: "Clothing",
        items: [
          { label: "T-Shirts", href: "/category/t-shirts" },
          { label: "Hoodies", href: "/category/hoodies", isNew: true },
          { label: "Jeans", href: "/category/jeans" },
          { label: "Jackets", href: "/category/jackets" },
          { label: "Activewear", href: "/category/activewear", isHot: true },
        ],
      },
      {
        title: "Accessories",
        items: [
          { label: "Hats", href: "/category/hats" },
          { label: "Bags", href: "/category/bags" },
          { label: "Socks", href: "/category/socks" },
          { label: "Belts", href: "/category/belts" },
          { label: "Scarves", href: "/category/scarves", isNew: true },
        ],
      },
      {
        title: "Collections",
        items: [
          { label: "Summer Essentials", href: "/collections/summer", badge: "-20%" },
          { label: "Winter Collection", href: "/collections/winter" },
          { label: "Limited Edition", href: "/collections/limited", isHot: true },
          { label: "Sustainable", href: "/collections/sustainable", isNew: true },
        ],
      },
    ],
  },
  categories: {
    columns: [
      {
        title: "Men",
        items: [
          { label: "Men's T-Shirts", href: "/men/t-shirts" },
          { label: "Men's Jeans", href: "/men/jeans" },
          { label: "Men's Shoes", href: "/men/shoes" },
          { label: "Men's Accessories", href: "/men/accessories" },
        ],
      },
      {
        title: "Women",
        items: [
          { label: "Women's Dresses", href: "/women/dresses", isNew: true },
          { label: "Women's Tops", href: "/women/tops" },
          { label: "Women's Jeans", href: "/women/jeans" },
          { label: "Women's Shoes", href: "/women/shoes" },
        ],
      },
      {
        title: "Kids",
        items: [
          { label: "Boys", href: "/kids/boys" },
          { label: "Girls", href: "/kids/girls" },
          { label: "Baby", href: "/kids/baby", isNew: true },
          { label: "School Uniforms", href: "/kids/school" },
        ],
      },
    ],
  },
};