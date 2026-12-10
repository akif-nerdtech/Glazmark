import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LOCAL_BUSINESS_SCHEMA, SITE_URL } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Glass Facade, Railings & Partitions in Nashik | Glazmark",
  description:
    "Glass facade, ACP work, railings, partitions, shower cubicles, mosquito mesh and invisible grills in Nashik.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Glass Facade, Railings & Partitions in Nashik | Glazmark",
    description:
      "Glass facade, ACP work, railings, partitions, shower cubicles, mosquito mesh and invisible grills in Nashik.",
    url: "/",
    siteName: "Glazmark Fenestration",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-facade.jpg",
        width: 1200,
        height: 675,
        alt: "Glazmark Fenestration glass facade building exterior in Nashik",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glass Facade, Railings & Partitions in Nashik | Glazmark",
    description:
      "Glass facade, ACP work, railings, partitions, shower cubicles, mosquito mesh and invisible grills in Nashik.",
    images: ["/images/hero-facade.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      // Browser extensions (e.g. Scribe) add attributes to <html> before hydration.
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#F4F6F8] text-[#101828]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
        {children}
      </body>
    </html>
  );
}
