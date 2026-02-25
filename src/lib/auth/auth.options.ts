import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcrypt";
import { syncUserToSanity } from "./syncUser";
import { sanityClient } from "../sanity/client";

const users: any[] = [];

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = users.find((u) => u.email === credentials.email);
        if (!user) return null;

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password,
        );

        if (!isValid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        };
      },
    }),

    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async session({ session, token }) {
      session.user.role = (token.role as "admin" | "customer") ?? "customer";
      return session;
    },

    async signIn({ user }) {
      await syncUserToSanity(user);
      return true;
    },

    async jwt({ token, user }) {
      /**
       * Only fetch role when user logs in
       */
      if (user?.email) {
        const dbUser = await sanityClient.fetch(
          `*[_type=="user" && email==$email][0]{role}`,
          { email: user.email },
        );

        token.role = dbUser?.role ?? "customer";
      }

      return token;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};
