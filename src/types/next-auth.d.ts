import 'next-auth';

declare module 'next-auth' {
  interface User {
    role?: string;
    id: string;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
      role: "admin" | "customer";
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: "admin" | "customer";
    id: string;
  }
}