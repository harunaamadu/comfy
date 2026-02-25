"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const SearchButton = () => {
  const [query, setQuery] = useState("");

  // Placeholder submit handler
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search submitted:", query);
    // Implement your search functionality here later
  };

  return (
    <Sheet>
      {/* Trigger Button */}
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg">
          <Search className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      {/* Full-screen Sheet */}
      <SheetContent
        className="container p-6 h-screen overflow-y-auto"
        side="top"
      >
        {/* Sheet Header */}
        <SheetHeader className="mb-4">
          <SheetTitle className="text-2xl font-bold">Search</SheetTitle>
        </SheetHeader>

        {/* Search Form */}
        <form onSubmit={handleSearchSubmit} className="mb-6 flex items-center gap-4">
          <Input
            placeholder="Type to search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full py-5! text-lg flex-1"
          />
          <Button size="icon-lg" type="submit">
            <Search className="h-5 w-5" />
          </Button>
        </form>

        {/* Suggestion Box */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Suggestions</h3>
          <div className="border border-dashed border-gray-300 rounded-lg p-4">
            Suggestion Box Placeholder
          </div>
        </div>

        {/* Recommended Box */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Recommended</h3>
          <div className="border border-dashed border-gray-300 rounded-lg p-4">
            Recommended Box Placeholder
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SearchButton;