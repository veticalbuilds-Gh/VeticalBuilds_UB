import { Inter, Playfair_Display, Michroma } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import MobileNavbar from "@/components/MobileNavbar";
import Footer from "@/components/Footer";
import ContactPopup from "@/components/ContactPopup";
import Preloader from "@/components/Preloader";
import FloatingWidgets from "@/components/FloatingWidgets";
import BrochureModalContainer from "@/components/BrochureModalContainer";
import JsonLd from "@/components/JsonLd";
import { COMPANY_INFO, SITE_URL, buildOrganizationGraph } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const michroma = Michroma({ weight: '400', subsets: ["latin"], variable: "--font-michroma", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Real Estate Company in Bangalore | Vetical Builds Pvt Ltd",
    template: "%s | Vetical Builds",
  },
  description:
    "Vetical Builds Pvt Ltd is a real estate and construction company in Bangalore offering apartments, luxury villas, BDA plots, and turnkey homes.",
  applicationName: COMPANY_INFO.shortName,
  authors: [{ name: COMPANY_INFO.name, url: SITE_URL }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: "Vetical Builds Pvt Ltd | Real Estate & Construction in Bangalore",
    description:
      "Explore RERA-registered apartments, luxury villas, residential plots, and turnkey construction services across Bengaluru with Vetical Builds Pvt Ltd.",
    url: SITE_URL,
    siteName: COMPANY_INFO.shortName,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Vetical Builds Pvt Ltd — Real Estate & Construction Company in Bengaluru",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vetical Builds Pvt Ltd | Real Estate & Construction in Bangalore",
    description:
      "Apartments, luxury villas, residential plots, and construction services in Bengaluru.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [{ url: "/logo.png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <head>
        <JsonLd data={buildOrganizationGraph()} />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${michroma.variable}`}>
        <Preloader />
        <Navbar />
        <MobileNavbar />
        <main>{children}</main>
        <FloatingWidgets />
        <Footer />
        <ContactPopup />
        <BrochureModalContainer />
      </body>
    </html>
  );
}
