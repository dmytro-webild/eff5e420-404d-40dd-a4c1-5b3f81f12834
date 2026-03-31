import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'JB Rivera & Sons Roofing | Big Island Roofing Contractors',
  description: 'Trusted roofing contractor in the Big Island of Hawaii. Specialists in roof repair, metal roof installation, and emergency roofing services for homes in Kona and beyond.',
  keywords: ["roofing contractor Big Island, roof repair Hawaii, metal roof installation Kona, emergency roof repair Hawaii, residential roofing Hawaii"],
  openGraph: {
    "title": "JB Rivera & Sons Roofing | Big Island Roofing Contractors",
    "description": "Expert roofing services for Kona, Waikoloa, and the Big Island. Trusted, professional, and reliable.",
    "type": "website",
    "siteName": "JB Rivera & Sons Roofing Co Inc"
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
