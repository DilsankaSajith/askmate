import GoogleProvider from 'next-auth/providers/google';
import { db } from './db';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async session({ session }) {
      try {
        const sessionUser = await db.user.findUnique({
          where: { email: session.user.email },
        });
        if (sessionUser) {
          session.user.id = sessionUser.id;
        }
        return session;
      } catch (error) {
        console.log(error);
        return session;
      }
    },
    async signIn({ profile }) {
      try {
        // 1. Check if user already exists
        const userExists = await db.user.findUnique({
          where: { email: profile.email },
        });
        // 2. If not, create a new user
        if (!userExists) {
          await db.user.create({
            data: {
              email: profile.email,
              username: profile.name.replace(/\s+/g, '').toLowerCase(),
              image: profile.picture,
            },
          });
        }
        return true;
      } catch (error) {
        console.log(error);
        return false;
      }
    },
  },
};
