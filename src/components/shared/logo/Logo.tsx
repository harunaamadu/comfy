"use client";

import { usePathname, useRouter } from "next/navigation";

const Logo = () => {
  const siteName = process.env.NEXT_PUBLIC_WEBSITE_NAME;
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = () => {
    // Only navigate if we are not already on the homepage
    if (pathname !== "/") {
      router.push("/");
    }
  };

  return (
    <button
      onClick={handleClick}
      className="text-2xl capitalize font-semibold md:font-bold select-none text-pretty"
    >
      {siteName}
    </button>
  );
};

export default Logo;