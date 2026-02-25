// src/app/(auth)/components/auth-header.tsx
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AuthHeaderProps {
  title: string;
  description?: string;
  showBackButton?: boolean;
}

export function AuthHeader({ title, description, showBackButton = true }: AuthHeaderProps) {
    return (
    <div className="flex flex-col space-y-2 text-center">
      {showBackButton && (
        <div className="mb-4">
          <Button variant="ghost" size="sm" asChild className="w-fit mx-auto">
            <Link href="/" className="flex items-center text-muted-foreground">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Home
            </Link>
          </Button>
        </div>
      )}
      <h1 className="text-2xl font-semibold tracking-tight">
        {title}
      </h1>
      {description && (
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}