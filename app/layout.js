import NoiseOverlay from '@/app/components/atoms/NoiseOverlay';
import SiteFooter from '@/app/components/organisms/SiteFooter';
import site from '@/app/config/site';
import { Outfit } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: site.name,
  description: site.description,
};

export const viewport = {
  themeColor: "#09090b",
  viewportFit: "cover",
};


export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} font-sans h-full antialiased selection:bg-primary-muted selection:text-primary`}
    >
      <body className="min-h-full flex flex-col bg-app-bg dark:bg-app-bg-dark text-app-text dark:text-app-text-dark relative">
        <NoiseOverlay />
        <Providers>
          {children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
