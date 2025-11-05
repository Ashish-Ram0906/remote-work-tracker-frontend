import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { auth, handlers, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 10 * 24 * 60 * 60, // 10 days in seconds
  },
  secret:
    process.env.AUTH_SECRET || "LDPFdQRsmgJPbuulTfnWwtnRJmMP3P7X+PBJNOkZLq0=",
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const res = await fetch(
            `${process.env.PUBLIC_BACKEND_URL}/auth/token`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                username: credentials.email as string,
                password: credentials.password as string,
              }),
            }
          );

          const data = await res.json();

          if (!res.ok) {
            console.error("Login failed:", data.detail || "Unknown error");
            return null;
          }

          // Return user object with token
          return {
            id: credentials.email as string,
            email: credentials.email as string,
            accessToken: data.access_token,
            tokenType: data.token_type,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async redirect({ url, baseUrl }) {
      // Redirect to dashboard after successful login
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      if (new URL(url).origin === baseUrl) return url;
      return `${baseUrl}/dashboard`;
    },
    async jwt({ token, user }) {
      // Store the access token in the JWT token
      if (user) {
        token.accessToken = user.accessToken;
        token.tokenType = user.tokenType;
        token.email = user.email;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      // Send properties to the client
      session.user.id = token.id as string;
      session.user.email = token.email as string;
      session.accessToken = token.accessToken as string;
      session.tokenType = token.tokenType as string;
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
});
