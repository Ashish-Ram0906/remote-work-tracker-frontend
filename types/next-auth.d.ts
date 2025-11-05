import { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      role?: string;
    } & DefaultSession["user"];
    accessToken?: string;
    tokenType?: string;
  }

  interface User extends DefaultUser {
    id: string;
    role?: string;
    accessToken?: string;
    tokenType?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role?: string;
    accessToken?: string;
    tokenType?: string;
  }
}
