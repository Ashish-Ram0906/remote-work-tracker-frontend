import type { Metadata } from "next";
import { Providers } from "@/components/providers/session-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Remote Work Tracker",
  description: "Manage your remote workforce efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
