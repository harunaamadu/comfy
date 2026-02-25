// src/app/(auth)/components/social-buttons.tsx
'use client';

import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';
import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';

import { signIn } from "next-auth/react";

export function SocialButtons() {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleSocialLogin = async (provider: string) => {
    try {
      setIsLoading(provider);
      // Add your social login logic here
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
      console.log(`Logging in with ${provider}`);
    } catch (error) {
      console.error(`Error logging in with ${provider}:`, error);
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      <Button
        variant="outline"
        type="button"
        disabled={isLoading !== null}
        onClick={() => handleSocialLogin('github')}
        className="w-full"
      >
        {isLoading === 'github' ? (
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        ) : (
          <>
            <Github className="mr-2 h-4 w-4" />
            Github
          </>
        )}
      </Button>
      <Button
        variant="outline"
        type="button"
        disabled={isLoading !== null}
        onClick={() => signIn("google", { callbackUrl: "/" })}
        className="w-full"
      >
        {isLoading === 'google' ? (
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        ) : (
          <>
            <FcGoogle className="mr-2 h-5 w-5" />
            Google
          </>
        )}
      </Button>
    </div>
  );
}