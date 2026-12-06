import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shobhit-portfolio.vercel.app"),
  title: {
    default: "Shobhit Singh | Developer Portfolio",
    template: "%s | Shobhit Singh",
  },
  description:
    "Personal portfolio of Shobhit Singh — MCA student at NIT Patna, aspiring software developer specializing in data science and machine learning.",
  openGraph: {
    title: "Shobhit Singh | Developer Portfolio",
    description:
      "MCA Student at NIT Patna | Aspiring Software Developer | Data Science & Machine Learning Enthusiast",
    url: "https://shobhit-portfolio.vercel.app",
    siteName: "Shobhit Singh Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shobhit Singh | Developer Portfolio",
    description:
      "MCA Student at NIT Patna | Aspiring Software Developer | Data Science & Machine Learning Enthusiast",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={inter.variable}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TooltipProvider>
            {children}
            <Navbar />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
