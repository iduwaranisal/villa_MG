import type { Metadata } from "next";
import "./globals.css";
import { ReduxProvider } from "@/redux/ReduxProvider";

export const metadata: Metadata = {
  title: "Greenland Jungle Sanctuary | Luxury Eco-Resort & Villas",
  description:
    "Experience pure serenity nestled inside pristine tropical rainforest. Luxury canopy villas, holistic botanical spa, wild gastronomy, and private waterfall sanctuaries at Greenland.",
  keywords: [
    "Greenland Hotel",
    "Jungle Villa",
    "Luxury Eco Resort",
    "Rainforest Sanctuary",
    "Canopy Pool Villa",
    "Hotel Booking"
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#FAF8F5] text-[#1A2621]">
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
